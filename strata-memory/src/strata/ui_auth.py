import base64
import hashlib
import hmac
import json
import secrets
import time
from http.cookies import SimpleCookie
from typing import Any, Dict, Optional

from starlette.responses import JSONResponse

from strata.config import settings

UI_SESSION_COOKIE = "strata_ui_session"
_FALLBACK_SECRET = secrets.token_hex(32)


def get_ui_auth_secret() -> str:
    return settings.ui_auth_secret or _FALLBACK_SECRET


def is_ui_auth_enabled() -> bool:
    return bool(settings.ui_auth_email and settings.ui_auth_password)


def create_session_token(email: str, ttl_seconds: int = 86400 * 7) -> str:
    payload = {
        "email": email,
        "exp": int(time.time()) + ttl_seconds,
    }
    payload_b64 = base64.urlsafe_b64encode(
        json.dumps(payload, separators=(",", ":")).encode("utf-8")
    ).rstrip(b"=").decode("ascii")
    sig = hmac.new(
        get_ui_auth_secret().encode("utf-8"),
        payload_b64.encode("ascii"),
        hashlib.sha256,
    ).hexdigest()
    return f"{payload_b64}.{sig}"


def verify_session_token(token: Optional[str]) -> Optional[str]:
    if not token or "." not in token or not is_ui_auth_enabled():
        return None
    try:
        payload_b64, sig = token.split(".", 1)
        expected_sig = hmac.new(
            get_ui_auth_secret().encode("utf-8"),
            payload_b64.encode("ascii"),
            hashlib.sha256,
        ).hexdigest()
        if not hmac.compare_digest(sig, expected_sig):
            return None

        padded = payload_b64 + "=" * (-len(payload_b64) % 4)
        payload = json.loads(base64.urlsafe_b64decode(padded.encode("ascii")).decode("utf-8"))
        if int(payload.get("exp", 0)) < int(time.time()):
            return None
        email = payload.get("email")
        if email and hmac.compare_digest(email, settings.ui_auth_email or ""):
            return email
        return None
    except Exception:
        return None


def _extract_cookie(headers: Dict[bytes, bytes], name: str) -> Optional[str]:
    raw_cookie = headers.get(b"cookie", b"").decode("latin-1")
    if not raw_cookie:
        return None
    cookie = SimpleCookie()
    try:
        cookie.load(raw_cookie)
    except Exception:
        return None
    morsel = cookie.get(name)
    return morsel.value if morsel else None


class UIAuthMiddleware:
    """ASGI middleware protecting Studio UI & Memory REST APIs when UI_AUTH_EMAIL/PASSWORD are set."""

    PROTECTED_PREFIXES = (
        "/v1/ui",
        "/ui",
        "/v1/memory",
        "/memory",
        "/v1/working-memory",
        "/working-memory",
    )

    def __init__(self, app: Any) -> None:
        self.app = app

    async def __call__(self, scope: Dict[str, Any], receive: Any, send: Any) -> None:
        if scope.get("type") != "http" or not is_ui_auth_enabled():
            await self.app(scope, receive, send)
            return

        method = scope.get("method", "GET").upper()
        if method == "OPTIONS":
            await self.app(scope, receive, send)
            return

        path = scope.get("path", "")
        if not path.startswith(self.PROTECTED_PREFIXES):
            await self.app(scope, receive, send)
            return

        headers = dict(scope.get("headers") or [])

        # Allow valid UI session cookie
        session_token = _extract_cookie(headers, UI_SESSION_COOKIE)
        if verify_session_token(session_token):
            await self.app(scope, receive, send)
            return

        # Also allow static MCP_AUTH_TOKEN Bearer header if configured
        if settings.mcp_auth_token:
            auth_header = headers.get(b"authorization", b"").decode("latin-1")
            if auth_header and hmac.compare_digest(auth_header, f"Bearer {settings.mcp_auth_token}"):
                await self.app(scope, receive, send)
                return

        resp = JSONResponse({"detail": "Authentication required"}, status_code=401)
        await resp(scope, receive, send)
