from fastapi import FastAPI
from fastapi.testclient import TestClient

from strata.config import settings
from strata.rest_api import api_router
from strata.ui_auth import UI_SESSION_COOKIE, UIAuthMiddleware


def _make_test_app() -> FastAPI:
    test_app = FastAPI()
    test_app.add_middleware(UIAuthMiddleware)
    test_app.include_router(api_router, prefix="/v1")
    return test_app


def test_ui_auth_blocks_unauthenticated_and_allows_valid_login(monkeypatch):
    monkeypatch.setattr(settings, "ui_auth_email", "mamkj333@gmail.com")
    monkeypatch.setattr(settings, "ui_auth_password", "StrataMemeory@1998")
    monkeypatch.setattr(settings, "ui_auth_secret", "test-secret-key-for-ui-auth")

    app = _make_test_app()
    client = TestClient(app)

    # 1. /v1/auth/me reports auth_required=True, authenticated=False
    me_resp = client.get("/v1/auth/me")
    assert me_resp.status_code == 200
    assert me_resp.json() == {
        "auth_required": True,
        "authenticated": False,
        "email": None,
    }

    # 2. Protected UI & memory endpoints reject unauthenticated calls with 401
    assert client.get("/v1/ui/stats").status_code == 401
    assert client.get("/v1/ui/memories").status_code == 401
    assert client.post("/v1/memory/recall", json={"query": "hello"}).status_code == 401

    # 3. Wrong password returns 401
    bad_login = client.post(
        "/v1/auth/login",
        json={"email": "mamkj333@gmail.com", "password": "wrong-password"},
    )
    assert bad_login.status_code == 401

    # 4. Correct email + password sets HttpOnly session cookie
    good_login = client.post(
        "/v1/auth/login",
        json={"email": "mamkj333@gmail.com", "password": "StrataMemeory@1998"},
    )
    assert good_login.status_code == 200
    assert good_login.json()["authenticated"] is True
    assert UI_SESSION_COOKIE in client.cookies

    # 5. /v1/auth/me now reports authenticated=True
    me_after = client.get("/v1/auth/me")
    assert me_after.status_code == 200
    assert me_after.json()["authenticated"] is True
    assert me_after.json()["email"] == "mamkj333@gmail.com"

    # 6. Logout clears cookie and revokes access
    logout_resp = client.post("/v1/auth/logout")
    assert logout_resp.status_code == 200
    assert client.get("/v1/ui/stats").status_code == 401
