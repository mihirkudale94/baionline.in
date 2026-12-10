from routers import chat, submissions


def test_chat_is_unavailable_without_a_key(client, monkeypatch):
    monkeypatch.delenv("GROQ_API_KEY", raising=False)
    assert client.post("/api/chat", json={"message": "hi"}).status_code == 503


def test_chat_is_rate_limited(client, monkeypatch):
    monkeypatch.setenv("GROQ_API_KEY", "test")
    monkeypatch.setattr(chat, "get_embedding", lambda text: None)

    def offline(*args, **kwargs):
        raise OSError

    monkeypatch.setattr(chat.urllib.request, "urlopen", offline)
    submissions._recent_posts.clear()
    codes = [client.post("/api/chat", json={"message": "hi"}).status_code
             for _ in range(chat.CHAT_RATE_LIMIT + 1)]
    submissions._recent_posts.clear()
    assert codes == [502] * chat.CHAT_RATE_LIMIT + [429]


def test_spoofed_forwarded_for_does_not_reset_the_limit(client):
    submissions._recent_posts.clear()
    codes = [client.post("/api/submissions", json={"form_type": "x", "data": {"a": "b"}},
                         headers={"X-Forwarded-For": f"10.0.0.{i}, 203.0.113.9"}).status_code
             for i in range(submissions.RATE_LIMIT_MAX + 1)]
    submissions._recent_posts.clear()
    assert codes[-1] == 429


def test_sponsor_checkout_stays_off_with_live_keys(client, monkeypatch):
    monkeypatch.setenv("RAZORPAY_KEY_ID", "rzp_live_x")
    monkeypatch.setenv("RAZORPAY_KEY_SECRET", "x")
    assert client.get("/api/sponsors/tiers").json()["enabled"] is False


def test_chat_context_builds_for_every_topic():
    for word in ("history", "chairman", "member", "wbsc", "event", "journal", "rera", "rent", "hello"):
        assert "baipune1@gmail.com" in chat.get_local_context(word)
    assert "4,087" in chat.get_local_context("membership fee")
