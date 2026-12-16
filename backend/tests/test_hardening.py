import io
import json

import rate_limit
from routers import chat, submissions


def test_chat_is_unavailable_without_a_key(client, monkeypatch):
    monkeypatch.delenv("GROQ_API_KEY", raising=False)
    assert client.post("/api/chat", json={"message": "hi"}).status_code == 503


def test_chat_is_rate_limited(client, monkeypatch):
    monkeypatch.setenv("GROQ_API_KEY", "test")

    def offline(*args, **kwargs):
        raise OSError

    monkeypatch.setattr(chat.urllib.request, "urlopen", offline)
    rate_limit._recent_posts.clear()
    codes = [client.post("/api/chat", json={"message": "hi"}).status_code
             for _ in range(chat.CHAT_RATE_LIMIT + 1)]
    rate_limit._recent_posts.clear()
    assert codes == [502] * chat.CHAT_RATE_LIMIT + [429]


def test_spoofed_forwarded_for_does_not_reset_the_limit(client):
    rate_limit._recent_posts.clear()
    codes = [client.post("/api/submissions", json={"form_type": "sponsors_inquiry", "data": {"a": "b"}},
                         headers={"X-Forwarded-For": f"10.0.0.{i}, 203.0.113.9"}).status_code
             for i in range(submissions.RATE_LIMIT_MAX + 1)]
    rate_limit._recent_posts.clear()
    assert codes[-1] == 429


def test_sponsor_checkout_enabled_with_live_keys(client, monkeypatch, db_path):
    monkeypatch.setenv("RAZORPAY_KEY_ID", "rzp_live_x")
    monkeypatch.setenv("RAZORPAY_KEY_SECRET", "x")
    assert client.get("/api/sponsors/tiers").json()["enabled"] is True


def test_sponsor_checkout_off_without_keys(client):
    # Both keys absent — payments_enabled() returns False.
    assert client.get("/api/sponsors/tiers").json()["enabled"] is False


def test_chat_context_holds_the_matching_site_facts():
    expected = {
        "how much does membership cost": "4,087",
        "who is the treasurer": "Sushil N. Agarwal",
        "who is on the housing committee": "S. B. Thorave",
        "what is the wbsc entry fee": "29,500",
        "do you help with RERA": "MahaRERA",
    }
    for question, fact in expected.items():
        context = chat.get_context(question)
        assert fact in context, question
        assert "baipune1@gmail.com" in context
        assert len(context) <= chat.CONTEXT_CHARS + 100
    # "current" must not be read as "rent".
    assert "Wheeling" not in chat.get_context("current")


def test_chat_sends_context_and_earlier_questions(client, monkeypatch):
    monkeypatch.setenv("GROQ_API_KEY", "test")
    sent = {}

    def fake(req, timeout):
        sent.update(json.loads(req.data))
        return io.BytesIO(json.dumps({"choices": [{"message": {"content": "**ok**"}}]}).encode())

    monkeypatch.setattr(chat.urllib.request, "urlopen", fake)
    rate_limit._recent_posts.clear()
    body = {"message": "and the fee?", "history": ["tell me about the wbsc awards"]}
    assert client.post("/api/chat", json=body).json()["reply"] == "ok"
    rate_limit._recent_posts.clear()
    assert sent["temperature"] == 0
    assert "29,500" in sent["messages"][0]["content"]
    assert "wbsc awards" in sent["messages"][1]["content"]


def test_youtube_endpoint_caches_and_survives_an_outage(monkeypatch):
    from fastapi import FastAPI
    from fastapi.testclient import TestClient

    from routers import youtube

    app = FastAPI()
    app.include_router(youtube.router)
    client = TestClient(app)

    calls = []

    def feed():
        calls.append(1)
        return [{"id": "abc", "title": "New upload"}]

    monkeypatch.setitem(youtube._cache, "at", 0.0)
    monkeypatch.setattr(youtube, "_fetch_videos", feed)
    assert client.get("/api/youtube").json() == [{"id": "abc", "title": "New upload"}]
    client.get("/api/youtube")
    assert len(calls) == 1  # second hit served from cache

    def down():
        raise OSError

    monkeypatch.setitem(youtube._cache, "at", 0.0)
    monkeypatch.setattr(youtube, "_fetch_videos", down)
    assert client.get("/api/youtube").json() == [{"id": "abc", "title": "New upload"}]
