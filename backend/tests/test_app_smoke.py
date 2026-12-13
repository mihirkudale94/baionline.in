"""The real app must import with every router wired in."""

import importlib
import sys


def test_main_app_registers_payment_and_submission_routes(monkeypatch):
    # Keep backend/.env out of the test process.
    monkeypatch.setattr("dotenv.load_dotenv", lambda *args, **kwargs: None)
    monkeypatch.delitem(sys.modules, "main", raising=False)

    main = importlib.import_module("main")

    paths = {route.path for route in main.app.routes}
    assert {
        "/api/payments/config",
        "/api/payments/order",
        "/api/payments/verify",
        "/api/submissions",
    } <= paths


def test_unknown_api_path_is_a_404_but_spa_paths_are_not(monkeypatch):
    from fastapi.testclient import TestClient

    monkeypatch.setattr("dotenv.load_dotenv", lambda *args, **kwargs: None)
    monkeypatch.delitem(sys.modules, "main", raising=False)
    client = TestClient(importlib.import_module("main").app)

    assert client.get("/api/no-such-route").status_code == 404
    assert client.get("/apply").status_code == 200


def test_responses_carry_security_and_cache_headers(monkeypatch):
    from fastapi.testclient import TestClient

    monkeypatch.setattr("dotenv.load_dotenv", lambda *args, **kwargs: None)
    monkeypatch.delitem(sys.modules, "main", raising=False)
    client = TestClient(importlib.import_module("main").app)

    res = client.get("/api/no-such-route", headers={"X-Forwarded-Proto": "https"})
    assert res.headers["X-Content-Type-Options"] == "nosniff"
    assert res.headers["X-Frame-Options"] == "SAMEORIGIN"
    assert "frame-ancestors 'self'" in res.headers["Content-Security-Policy"]
    assert "max-age=31536000" in res.headers["Strict-Transport-Security"]
    assert "Strict-Transport-Security" not in client.get("/api/no-such-route").headers  # plain http
    assert client.get("/apply").headers.get("Cache-Control", "no-cache") == "no-cache"
