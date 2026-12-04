import base64
import hashlib
from urllib.parse import parse_qs, urlparse

import pytest
from starlette.testclient import TestClient

from fastmcp import FastMCP
from fastmcp.server.auth import MultiAuth, RemoteAuthProvider
from fastmcp.server.auth.providers.google import GoogleProvider

from strata.config import StrataSettings
from strata.local_oauth import StrataLocalOAuthProvider
from strata.mcp_server import build_mcp_auth_provider


def test_build_mcp_auth_provider_disabled():
    cfg = StrataSettings(mcp_oauth_provider=None)
    assert build_mcp_auth_provider(cfg) is None


def test_build_mcp_auth_provider_requires_public_url():
    cfg = StrataSettings(
        mcp_oauth_provider="google",
        mcp_public_url=None,
        mcp_oauth_client_id="cid",
        mcp_oauth_client_secret="csec",
    )
    with pytest.raises(ValueError, match="MCP_PUBLIC_URL"):
        build_mcp_auth_provider(cfg)


def test_build_mcp_auth_provider_google_routes_and_challenge():
    cfg = StrataSettings(
        mcp_oauth_provider="google",
        mcp_public_url="https://memory.example.com",
        mcp_oauth_client_id="google-client-id",
        mcp_oauth_client_secret="google-client-secret",
        mcp_oauth_jwt_signing_key="test-signing-key-32-bytes-minimum!!",
    )
    auth = build_mcp_auth_provider(cfg)
    assert isinstance(auth, GoogleProvider)

    server = FastMCP("test-strata", auth=auth)
    app = server.http_app(transport="streamable-http", path="/mcp", stateless_http=True)
    route_paths = {r.path for r in app.routes}

    assert "/.well-known/oauth-authorization-server" in route_paths
    assert "/.well-known/oauth-protected-resource/mcp" in route_paths
    assert "/authorize" in route_paths
    assert "/token" in route_paths
    assert "/register" in route_paths
    assert "/auth/callback" in route_paths

    with TestClient(app) as client:
        meta_resp = client.get("/.well-known/oauth-protected-resource/mcp")
        assert meta_resp.status_code == 200
        assert meta_resp.json()["resource"] == "https://memory.example.com/mcp"

        unauth_resp = client.post("/mcp", json={"jsonrpc": "2.0", "id": 1, "method": "initialize"})
        assert unauth_resp.status_code == 401
        assert "Bearer" in unauth_resp.headers.get("www-authenticate", "")


def test_build_mcp_auth_provider_google_with_static_bearer_multiauth():
    cfg = StrataSettings(
        mcp_oauth_provider="google",
        mcp_public_url="https://memory.example.com",
        mcp_oauth_client_id="google-client-id",
        mcp_oauth_client_secret="google-client-secret",
        mcp_auth_token="static-cli-token",
    )
    auth = build_mcp_auth_provider(cfg)
    assert isinstance(auth, MultiAuth)


def test_build_mcp_auth_provider_oidc_jwt():
    cfg = StrataSettings(
        mcp_oauth_provider="oidc_jwt",
        mcp_public_url="https://memory.example.com",
        mcp_oauth_issuer_url="https://auth.example.com",
        mcp_oauth_jwks_uri="https://auth.example.com/.well-known/jwks.json",
        mcp_oauth_audience="strata-memory",
    )
    auth = build_mcp_auth_provider(cfg)
    assert isinstance(auth, RemoteAuthProvider)


def test_build_mcp_auth_provider_invalid_name():
    cfg = StrataSettings(
        mcp_oauth_provider="unknown-idp",
        mcp_public_url="https://memory.example.com",
    )
    with pytest.raises(ValueError, match="Unsupported MCP_OAUTH_PROVIDER"):
        build_mcp_auth_provider(cfg)


def test_local_oauth_full_pkce_flow():
    auth = StrataLocalOAuthProvider(
        base_url="https://memory.example.com",
        password="super-secret-passcode",
        use_db=False,
    )

    server = FastMCP("test-strata-local", auth=auth)
    app = server.http_app(transport="streamable-http", path="/mcp", stateless_http=True)

    with TestClient(app) as client:
        # 1. Dynamic Client Registration (DCR)
        reg_resp = client.post(
            "/register",
            json={
                "client_name": "Gemini Custom Connection",
                "redirect_uris": ["https://oauth-redirect.googleusercontent.com/callback"],
                "grant_types": ["authorization_code", "refresh_token"],
                "response_types": ["code"],
                "token_endpoint_auth_method": "none",
            },
        )
        assert reg_resp.status_code == 201
        client_id = reg_resp.json()["client_id"]

        # 2. PKCE challenge
        code_verifier = "test-verifier-string-with-enough-entropy-1234567890"
        code_challenge = (
            base64.urlsafe_b64encode(hashlib.sha256(code_verifier.encode()).digest())
            .rstrip(b"=")
            .decode()
        )

        # 3. /authorize redirects to /oauth/login?tx=...
        auth_resp = client.get(
            "/authorize",
            params={
                "response_type": "code",
                "client_id": client_id,
                "redirect_uri": "https://oauth-redirect.googleusercontent.com/callback",
                "code_challenge": code_challenge,
                "code_challenge_method": "S256",
                "state": "xyz123",
            },
            follow_redirects=False,
        )
        assert auth_resp.status_code == 302
        login_loc = auth_resp.headers["location"]
        assert "/oauth/login?tx=" in login_loc
        tx_id = parse_qs(urlparse(login_loc).query)["tx"][0]

        # 4. GET login form
        form_resp = client.get(f"/oauth/login?tx={tx_id}")
        assert form_resp.status_code == 200
        assert "Gemini Custom Connection" in form_resp.text

        # 5. Wrong passcode -> 401
        bad_login = client.post(
            "/oauth/login",
            data={"tx": tx_id, "password": "wrong"},
            follow_redirects=False,
        )
        assert bad_login.status_code == 401
        assert "Invalid passcode" in bad_login.text

        # 6. Correct passcode -> 302 back to Gemini redirect_uri with code
        ok_login = client.post(
            "/oauth/login",
            data={"tx": tx_id, "password": "super-secret-passcode"},
            follow_redirects=False,
        )
        assert ok_login.status_code == 302
        callback_url = ok_login.headers["location"]
        callback_qs = parse_qs(urlparse(callback_url).query)
        assert callback_qs["state"][0] == "xyz123"
        auth_code = callback_qs["code"][0]

        # 7. Exchange code + PKCE verifier at /token
        token_resp = client.post(
            "/token",
            data={
                "grant_type": "authorization_code",
                "code": auth_code,
                "client_id": client_id,
                "redirect_uri": "https://oauth-redirect.googleusercontent.com/callback",
                "code_verifier": code_verifier,
            },
        )
        assert token_resp.status_code == 200
        access_token = token_resp.json()["access_token"]

        # 8. Call /mcp with issued OAuth Bearer token
        mcp_resp = client.post(
            "/mcp",
            headers={
                "Authorization": f"Bearer {access_token}",
                "Accept": "application/json, text/event-stream",
            },
            json={
                "jsonrpc": "2.0",
                "id": 1,
                "method": "initialize",
                "params": {
                    "protocolVersion": "2024-11-05",
                    "capabilities": {},
                    "clientInfo": {"name": "gemini", "version": "1.0"},
                },
            },
        )
        assert mcp_resp.status_code == 200


def test_local_oauth_db_persistence():
    """Verifies DB-backed OAuth survives a simulated server restart (new provider instance)."""
    shared_db = {"clients": {}, "codes": {}, "tokens": {}}

    class FakeConn:
        async def __aenter__(self):
            return self

        async def __aexit__(self, *args):
            pass

        def transaction(self):
            return self

        async def execute(self, sql, *args):
            s = " ".join(sql.split())
            if s.startswith("CREATE TABLE"):
                return
            if "INSERT INTO oauth_clients" in s:
                shared_db["clients"][args[0]] = args[1]
            elif "INSERT INTO oauth_auth_codes" in s:
                shared_db["codes"][args[0]] = {"client_id": args[1], "data": args[2]}
            elif "DELETE FROM oauth_auth_codes" in s:
                shared_db["codes"].pop(args[0], None)
            elif "INSERT INTO oauth_tokens" in s:
                tok, ttype, cid, paired, data = args[0], s.split("'")[1], args[1], args[2], args[3]
                shared_db["tokens"][tok] = {
                    "token_type": ttype,
                    "client_id": cid,
                    "paired_token": paired,
                    "data": data,
                }
            elif "DELETE FROM oauth_tokens" in s:
                shared_db["tokens"].pop(args[0], None)

        async def fetchrow(self, sql, *args):
            s = " ".join(sql.split())
            if "FROM oauth_clients" in s:
                data = shared_db["clients"].get(args[0])
                return {"data": data} if data else None
            if "FROM oauth_auth_codes" in s:
                row = shared_db["codes"].get(args[0])
                if row and row["client_id"] == args[1]:
                    return {"data": row["data"]}
                return None
            if "FROM oauth_tokens" in s:
                row = shared_db["tokens"].get(args[0])
                if not row:
                    return None
                if "token_type = 'access'" in s and row["token_type"] != "access":
                    return None
                if "token_type = 'refresh'" in s and (row["token_type"] != "refresh" or row["client_id"] != args[1]):
                    return None
                return row
            return None

    class FakePool:
        def acquire(self):
            return FakeConn()

    fake_pool = FakePool()

    async def pool_getter():
        return fake_pool

    auth1 = StrataLocalOAuthProvider(
        base_url="https://memory.example.com",
        password="super-secret-passcode",
        use_db=True,
        pool_getter=pool_getter,
    )
    server1 = FastMCP("test-db-1", auth=auth1)
    app1 = server1.http_app(transport="streamable-http", path="/mcp", stateless_http=True)

    with TestClient(app1) as c1:
        reg = c1.post(
            "/register",
            json={
                "client_name": "ChatGPT Connector",
                "redirect_uris": ["https://chatgpt.com/connector_platform_oauth_redirect"],
                "grant_types": ["authorization_code", "refresh_token"],
                "response_types": ["code"],
                "token_endpoint_auth_method": "none",
            },
        )
        assert reg.status_code == 201
        cid = reg.json()["client_id"]

        verifier = "db-persistence-pkce-verifier-with-enough-entropy-123456"
        challenge = (
            base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest())
            .rstrip(b"=")
            .decode()
        )
        auth_r = c1.get(
            "/authorize",
            params={
                "response_type": "code",
                "client_id": cid,
                "redirect_uri": "https://chatgpt.com/connector_platform_oauth_redirect",
                "code_challenge": challenge,
                "code_challenge_method": "S256",
                "state": "s1",
            },
            follow_redirects=False,
        )
        tx_id = parse_qs(urlparse(auth_r.headers["location"]).query)["tx"][0]
        ok_r = c1.post(
            "/oauth/login",
            data={"tx": tx_id, "password": "super-secret-passcode"},
            follow_redirects=False,
        )
        code = parse_qs(urlparse(ok_r.headers["location"]).query)["code"][0]
        tok_r = c1.post(
            "/token",
            data={
                "grant_type": "authorization_code",
                "code": code,
                "client_id": cid,
                "redirect_uri": "https://chatgpt.com/connector_platform_oauth_redirect",
                "code_verifier": verifier,
            },
        )
        assert tok_r.status_code == 200
        access_token = tok_r.json()["access_token"]
        refresh_token = tok_r.json()["refresh_token"]

    # Simulate full server restart with a brand new StrataLocalOAuthProvider instance
    auth2 = StrataLocalOAuthProvider(
        base_url="https://memory.example.com",
        password="super-secret-passcode",
        use_db=True,
        pool_getter=pool_getter,
    )
    server2 = FastMCP("test-db-2", auth=auth2)
    app2 = server2.http_app(transport="streamable-http", path="/mcp", stateless_http=True)
    with TestClient(app2) as c2:
        mcp_r = c2.post(
            "/mcp",
            headers={
                "Authorization": f"Bearer {access_token}",
                "Accept": "application/json, text/event-stream",
            },
            json={
                "jsonrpc": "2.0",
                "id": 2,
                "method": "initialize",
                "params": {
                    "protocolVersion": "2024-11-05",
                    "capabilities": {},
                    "clientInfo": {"name": "chatgpt", "version": "1.0"},
                },
            },
        )
        assert mcp_r.status_code == 200

        # Also verify refresh token works after restart
        ref_r = c2.post(
            "/token",
            data={
                "grant_type": "refresh_token",
                "refresh_token": refresh_token,
                "client_id": cid,
            },
        )
        assert ref_r.status_code == 200
        assert ref_r.json()["access_token"] != access_token
