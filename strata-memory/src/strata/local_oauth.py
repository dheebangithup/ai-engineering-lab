from datetime import datetime, timezone
import hmac
import html
import secrets
import time
from typing import Any, Callable, Coroutine, Dict, Optional

from mcp.server.auth.provider import (
    AccessToken,
    AuthorizationCode,
    AuthorizationParams,
    AuthorizeError,
    RefreshToken,
    TokenError,
    construct_redirect_uri,
)
from mcp.shared.auth import OAuthClientInformationFull, OAuthToken
from starlette.requests import Request
from starlette.responses import HTMLResponse, RedirectResponse
from starlette.routing import Route

from fastmcp.server.auth.auth import ClientRegistrationOptions, RevocationOptions
from fastmcp.server.auth.providers.in_memory import (
    DEFAULT_ACCESS_TOKEN_EXPIRY_SECONDS,
    DEFAULT_AUTH_CODE_EXPIRY_SECONDS,
    InMemoryOAuthProvider,
)

_TX_EXPIRY_SECONDS = 10 * 60

_OAUTH_DDL = """
CREATE TABLE IF NOT EXISTS oauth_clients (
    client_id TEXT PRIMARY KEY,
    data JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS oauth_auth_codes (
    code TEXT PRIMARY KEY,
    client_id TEXT NOT NULL,
    data JSONB NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL
);
CREATE TABLE IF NOT EXISTS oauth_tokens (
    token TEXT PRIMARY KEY,
    token_type TEXT NOT NULL CHECK (token_type IN ('access', 'refresh')),
    client_id TEXT NOT NULL,
    paired_token TEXT,
    data JSONB NOT NULL,
    expires_at TIMESTAMPTZ
);
"""


def _render_login_html(tx_id: str, client_name: str, error: Optional[str] = None) -> str:
    safe_tx = html.escape(tx_id, quote=True)
    safe_client = html.escape(client_name or "MCP Client", quote=True)
    error_block = f'<div class="error">{html.escape(error)}</div>' if error else ""
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Authorize Strata Memory</title>
  <style>
    body {{
      margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #090d16; color: #e2e8f0; display: flex; align-items: center;
      justify-content: center; min-height: 100vh; padding: 16px;
    }}
    .card {{
      width: 100%; max-width: 380px; background: #0f172a; border: 1px solid #1e293b;
      border-radius: 16px; padding: 28px; box-shadow: 0 20px 50px rgba(0,0,0,0.5);
    }}
    .badge {{
      display: inline-block; font-size: 11px; font-weight: 600; color: #818cf8;
      background: rgba(99,102,241,0.12); border: 1px solid rgba(99,102,241,0.3);
      padding: 3px 10px; border-radius: 999px; margin-bottom: 12px;
    }}
    h1 {{ font-size: 18px; margin: 0 0 8px 0; color: #f8fafc; }}
    p {{ font-size: 13px; color: #94a3b8; margin: 0 0 20px 0; line-height: 1.5; }}
    label {{ display: block; font-size: 12px; font-weight: 600; color: #cbd5e1; margin-bottom: 6px; }}
    input[type="password"] {{
      width: 100%; box-sizing: border-box; padding: 10px 12px; border-radius: 10px;
      border: 1px solid #334155; background: #020617; color: #f8fafc; font-size: 14px;
      margin-bottom: 16px; outline: none;
    }}
    input[type="password"]:focus {{ border-color: #6366f1; }}
    button {{
      width: 100%; padding: 10px 14px; border-radius: 10px; border: none;
      background: #6366f1; color: #fff; font-size: 14px; font-weight: 600; cursor: pointer;
    }}
    button:hover {{ background: #4f46e5; }}
    .error {{
      background: rgba(244,63,94,0.12); border: 1px solid rgba(244,63,94,0.35);
      color: #fda4af; font-size: 12px; padding: 8px 10px; border-radius: 8px; margin-bottom: 14px;
    }}
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">Strata Memory • OAuth 2.1</div>
    <h1>Authorize Connection</h1>
    <p><strong>{safe_client}</strong> is requesting access to your Strata Memory Engine. Enter your passcode to continue.</p>
    {error_block}
    <form method="POST" action="/oauth/login">
      <input type="hidden" name="tx" value="{safe_tx}" />
      <label for="password">Access Passcode</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required autofocus />
      <button type="submit">Approve &amp; Connect</button>
    </form>
  </div>
</body>
</html>"""


class StrataLocalOAuthProvider(InMemoryOAuthProvider):
    """Self-contained OAuth 2.1 Authorization Server backed by PostgreSQL.

    Stores registered clients, authorization codes, access tokens, and refresh
    tokens in Neon/PostgreSQL (`oauth_clients`, `oauth_auth_codes`, `oauth_tokens`)
    so Gemini Custom Connections & ChatGPT Connectors stay authenticated across
    server restarts and container rebuilds.
    """

    def __init__(
        self,
        *,
        base_url: str,
        password: str,
        use_db: bool = True,
        pool_getter: Optional[Callable[[], Coroutine[Any, Any, Any]]] = None,
    ) -> None:
        if not password:
            raise ValueError("MCP_OAUTH_LOCAL_PASSWORD must be non-empty when MCP_OAUTH_PROVIDER='local'.")
        super().__init__(
            base_url=base_url,
            client_registration_options=ClientRegistrationOptions(
                enabled=True,
                valid_scopes=["strata:all"],
                default_scopes=["strata:all"],
            ),
            revocation_options=RevocationOptions(enabled=True),
        )
        self._password = password
        self._use_db = use_db
        self._pool_getter = pool_getter
        self._tables_ensured_for_pool_id: Optional[int] = None
        self._pending_tx: Dict[str, Dict[str, Any]] = {}

    async def _get_pool(self) -> Any:
        if self._pool_getter is not None:
            pool = await self._pool_getter()
        else:
            from strata.db import get_db_pool
            pool = await get_db_pool()

        if self._tables_ensured_for_pool_id != id(pool):
            async with pool.acquire() as conn:
                await conn.execute(_OAUTH_DDL)
            self._tables_ensured_for_pool_id = id(pool)
        return pool

    def _prune_expired_tx(self) -> None:
        now = time.time()
        expired = [k for k, v in self._pending_tx.items() if v["expires_at"] < now]
        for k in expired:
            self._pending_tx.pop(k, None)

    async def get_client(self, client_id: str) -> Optional[OAuthClientInformationFull]:
        if not self._use_db:
            return await super().get_client(client_id)
        pool = await self._get_pool()
        async with pool.acquire() as conn:
            row = await conn.fetchrow(
                "SELECT data FROM oauth_clients WHERE client_id = $1;",
                client_id,
            )
            if not row:
                return None
            return OAuthClientInformationFull.model_validate(row["data"])

    async def register_client(self, client_info: OAuthClientInformationFull) -> None:
        await super().register_client(client_info)
        if not self._use_db or not client_info.client_id:
            return
        pool = await self._get_pool()
        async with pool.acquire() as conn:
            await conn.execute(
                """
                INSERT INTO oauth_clients (client_id, data)
                VALUES ($1, $2)
                ON CONFLICT (client_id) DO UPDATE SET data = EXCLUDED.data;
                """,
                client_info.client_id,
                client_info.model_dump(mode="json"),
            )

    async def authorize(
        self, client: OAuthClientInformationFull, params: AuthorizationParams
    ) -> str:
        stored = await self.get_client(client.client_id or "")
        if not stored:
            raise AuthorizeError(
                error="unauthorized_client",
                error_description=f"Client '{client.client_id}' not registered.",
            )

        self._prune_expired_tx()
        tx_id = secrets.token_urlsafe(24)
        self._pending_tx[tx_id] = {
            "client": stored,
            "params": params,
            "expires_at": time.time() + _TX_EXPIRY_SECONDS,
        }
        return f"{str(self.base_url).rstrip('/')}/oauth/login?tx={tx_id}"

    async def load_authorization_code(
        self, client: OAuthClientInformationFull, authorization_code: str
    ) -> Optional[AuthorizationCode]:
        if not self._use_db:
            return await super().load_authorization_code(client, authorization_code)
        pool = await self._get_pool()
        async with pool.acquire() as conn:
            row = await conn.fetchrow(
                "SELECT data FROM oauth_auth_codes WHERE code = $1 AND client_id = $2;",
                authorization_code,
                client.client_id,
            )
            if not row:
                return None
            auth_code = AuthorizationCode.model_validate(row["data"])
            if auth_code.expires_at < time.time():
                await conn.execute("DELETE FROM oauth_auth_codes WHERE code = $1;", authorization_code)
                return None
            return auth_code

    async def exchange_authorization_code(
        self, client: OAuthClientInformationFull, authorization_code: AuthorizationCode
    ) -> OAuthToken:
        if not self._use_db:
            return await super().exchange_authorization_code(client, authorization_code)

        pool = await self._get_pool()
        access_token_str = f"strata_at_{secrets.token_hex(24)}"
        refresh_token_str = f"strata_rt_{secrets.token_hex(24)}"
        expires_at_epoch = int(time.time()) + DEFAULT_ACCESS_TOKEN_EXPIRY_SECONDS
        expires_at_dt = datetime.fromtimestamp(expires_at_epoch, tz=timezone.utc)

        access_obj = AccessToken(
            token=access_token_str,
            client_id=client.client_id or "",
            scopes=authorization_code.scopes,
            expires_at=expires_at_epoch,
            resource=authorization_code.resource,
        )
        refresh_obj = RefreshToken(
            token=refresh_token_str,
            client_id=client.client_id or "",
            scopes=authorization_code.scopes,
        )

        async with pool.acquire() as conn:
            async with conn.transaction():
                await conn.execute(
                    "DELETE FROM oauth_auth_codes WHERE code = $1;",
                    authorization_code.code,
                )
                await conn.execute(
                    """
                    INSERT INTO oauth_tokens (token, token_type, client_id, paired_token, data, expires_at)
                    VALUES ($1, 'access', $2, $3, $4, $5);
                    """,
                    access_token_str,
                    client.client_id or "",
                    refresh_token_str,
                    access_obj.model_dump(mode="json"),
                    expires_at_dt,
                )
                await conn.execute(
                    """
                    INSERT INTO oauth_tokens (token, token_type, client_id, paired_token, data, expires_at)
                    VALUES ($1, 'refresh', $2, $3, $4, NULL);
                    """,
                    refresh_token_str,
                    client.client_id or "",
                    access_token_str,
                    refresh_obj.model_dump(mode="json"),
                )

        return OAuthToken(
            access_token=access_token_str,
            token_type="Bearer",
            expires_in=DEFAULT_ACCESS_TOKEN_EXPIRY_SECONDS,
            refresh_token=refresh_token_str,
            scope=" ".join(authorization_code.scopes) if authorization_code.scopes else None,
        )

    async def load_access_token(self, token: str) -> Optional[AccessToken]:
        if not self._use_db:
            return await super().load_access_token(token)
        pool = await self._get_pool()
        async with pool.acquire() as conn:
            row = await conn.fetchrow(
                "SELECT data FROM oauth_tokens WHERE token = $1 AND token_type = 'access';",
                token,
            )
            if not row:
                return None
            access_obj = AccessToken.model_validate(row["data"])
            if access_obj.expires_at and access_obj.expires_at < time.time():
                await conn.execute("DELETE FROM oauth_tokens WHERE token = $1;", token)
                return None
            return access_obj

    async def load_refresh_token(
        self, client: OAuthClientInformationFull, refresh_token: str
    ) -> Optional[RefreshToken]:
        if not self._use_db:
            return await super().load_refresh_token(client, refresh_token)
        pool = await self._get_pool()
        async with pool.acquire() as conn:
            row = await conn.fetchrow(
                "SELECT data FROM oauth_tokens WHERE token = $1 AND token_type = 'refresh' AND client_id = $2;",
                refresh_token,
                client.client_id,
            )
            if not row:
                return None
            refresh_obj = RefreshToken.model_validate(row["data"])
            if refresh_obj.expires_at and refresh_obj.expires_at < time.time():
                await conn.execute("DELETE FROM oauth_tokens WHERE token = $1;", refresh_token)
                return None
            return refresh_obj

    async def exchange_refresh_token(
        self,
        client: OAuthClientInformationFull,
        refresh_token: RefreshToken,
        scopes: list[str],
    ) -> OAuthToken:
        if not self._use_db:
            return await super().exchange_refresh_token(client, refresh_token, scopes)

        if refresh_token.client_id != client.client_id:
            raise TokenError(
                error="invalid_grant",
                error_description="Refresh token does not belong to this client.",
            )

        effective_scopes = scopes if scopes else refresh_token.scopes
        if refresh_token.scopes and not set(effective_scopes).issubset(set(refresh_token.scopes)):
            raise TokenError(
                error="invalid_scope",
                error_description="Requested scopes exceed originally granted scopes.",
            )

        new_access_str = f"strata_at_{secrets.token_hex(24)}"
        new_refresh_str = f"strata_rt_{secrets.token_hex(24)}"
        expires_at_epoch = int(time.time()) + DEFAULT_ACCESS_TOKEN_EXPIRY_SECONDS
        expires_at_dt = datetime.fromtimestamp(expires_at_epoch, tz=timezone.utc)

        new_access_obj = AccessToken(
            token=new_access_str,
            client_id=client.client_id or "",
            scopes=effective_scopes,
            expires_at=expires_at_epoch,
        )
        new_refresh_obj = RefreshToken(
            token=new_refresh_str,
            client_id=client.client_id or "",
            scopes=effective_scopes,
        )

        pool = await self._get_pool()
        async with pool.acquire() as conn:
            async with conn.transaction():
                # Revoke old refresh token and any paired access token
                old_row = await conn.fetchrow(
                    "SELECT paired_token FROM oauth_tokens WHERE token = $1;",
                    refresh_token.token,
                )
                await conn.execute("DELETE FROM oauth_tokens WHERE token = $1;", refresh_token.token)
                if old_row and old_row["paired_token"]:
                    await conn.execute("DELETE FROM oauth_tokens WHERE token = $1;", old_row["paired_token"])

                await conn.execute(
                    """
                    INSERT INTO oauth_tokens (token, token_type, client_id, paired_token, data, expires_at)
                    VALUES ($1, 'access', $2, $3, $4, $5);
                    """,
                    new_access_str,
                    client.client_id or "",
                    new_refresh_str,
                    new_access_obj.model_dump(mode="json"),
                    expires_at_dt,
                )
                await conn.execute(
                    """
                    INSERT INTO oauth_tokens (token, token_type, client_id, paired_token, data, expires_at)
                    VALUES ($1, 'refresh', $2, $3, $4, NULL);
                    """,
                    new_refresh_str,
                    client.client_id or "",
                    new_access_str,
                    new_refresh_obj.model_dump(mode="json"),
                )

        return OAuthToken(
            access_token=new_access_str,
            token_type="Bearer",
            expires_in=DEFAULT_ACCESS_TOKEN_EXPIRY_SECONDS,
            refresh_token=new_refresh_str,
            scope=" ".join(effective_scopes) if effective_scopes else None,
        )

    async def revoke_token(self, token: AccessToken | RefreshToken) -> None:
        if not self._use_db:
            await super().revoke_token(token)
            return
        pool = await self._get_pool()
        async with pool.acquire() as conn:
            row = await conn.fetchrow(
                "SELECT paired_token FROM oauth_tokens WHERE token = $1;",
                token.token,
            )
            await conn.execute("DELETE FROM oauth_tokens WHERE token = $1;", token.token)
            if row and row["paired_token"]:
                await conn.execute("DELETE FROM oauth_tokens WHERE token = $1;", row["paired_token"])

    async def _handle_login_get(self, request: Request) -> HTMLResponse:
        self._prune_expired_tx()
        tx_id = request.query_params.get("tx", "")
        tx = self._pending_tx.get(tx_id)
        if not tx:
            return HTMLResponse(
                "<h3>Authorization session expired or invalid. Please retry from your client.</h3>",
                status_code=400,
            )
        client: OAuthClientInformationFull = tx["client"]
        client_name = client.client_name or client.client_id or "MCP Client"
        return HTMLResponse(_render_login_html(tx_id, client_name))

    async def _handle_login_post(self, request: Request) -> HTMLResponse | RedirectResponse:
        self._prune_expired_tx()
        form = await request.form()
        tx_id = str(form.get("tx", ""))
        submitted_pw = str(form.get("password", ""))

        tx = self._pending_tx.get(tx_id)
        if not tx:
            return HTMLResponse(
                "<h3>Authorization session expired or invalid. Please retry from your client.</h3>",
                status_code=400,
            )

        client: OAuthClientInformationFull = tx["client"]
        params: AuthorizationParams = tx["params"]
        client_name = client.client_name or client.client_id or "MCP Client"

        if not hmac.compare_digest(submitted_pw, self._password):
            return HTMLResponse(
                _render_login_html(tx_id, client_name, error="Invalid passcode. Please try again."),
                status_code=401,
            )

        self._pending_tx.pop(tx_id, None)

        auth_code_value = f"strata_code_{secrets.token_hex(20)}"
        expires_at = time.time() + DEFAULT_AUTH_CODE_EXPIRY_SECONDS

        scopes_list = params.scopes if params.scopes is not None else []
        if client.scope:
            allowed = set(client.scope.split())
            scopes_list = [s for s in scopes_list if s in allowed]

        auth_code = AuthorizationCode(
            code=auth_code_value,
            client_id=client.client_id or "",
            redirect_uri=params.redirect_uri,
            redirect_uri_provided_explicitly=params.redirect_uri_provided_explicitly,
            scopes=scopes_list,
            expires_at=expires_at,
            code_challenge=params.code_challenge,
            resource=params.resource,
        )

        if self._use_db:
            pool = await self._get_pool()
            expires_dt = datetime.fromtimestamp(expires_at, tz=timezone.utc)
            async with pool.acquire() as conn:
                await conn.execute(
                    """
                    INSERT INTO oauth_auth_codes (code, client_id, data, expires_at)
                    VALUES ($1, $2, $3, $4);
                    """,
                    auth_code_value,
                    client.client_id or "",
                    auth_code.model_dump(mode="json"),
                    expires_dt,
                )
        else:
            self.auth_codes[auth_code_value] = auth_code

        redirect_target = construct_redirect_uri(
            str(params.redirect_uri), code=auth_code_value, state=params.state
        )
        return RedirectResponse(url=redirect_target, status_code=302)

    def get_routes(self, mcp_path: Optional[str] = None) -> list[Route]:
        routes = super().get_routes(mcp_path)
        routes.append(
            Route(
                path="/oauth/login",
                endpoint=self._handle_login_get,
                methods=["GET"],
            )
        )
        routes.append(
            Route(
                path="/oauth/login",
                endpoint=self._handle_login_post,
                methods=["POST"],
            )
        )
        return routes
