import rate_limit
import storage
from routers import submissions

BODY = {"form_type": "contact", "data": {"name": "A", "email": "a@b.com"}}


from typing import ClassVar


class FakeSMTP:
    sent: ClassVar[list] = []
    fail: ClassVar[bool] = False

    def __init__(self, *args, **kwargs):
        if FakeSMTP.fail:
            raise OSError("down")

    def __enter__(self):
        return self

    def __exit__(self, *args):
        return False

    def login(self, user, password):
        assert password == "abcdefgh"

    def send_message(self, message):
        FakeSMTP.sent.append(message)


def test_enquiry_is_emailed_on_a_read_only_host(client, monkeypatch):
    monkeypatch.setattr(storage, "AVAILABLE", False)
    monkeypatch.setattr(submissions.smtplib, "SMTP_SSL", FakeSMTP)
    monkeypatch.setenv("SMTP_USER", "sender@example.com")
    monkeypatch.setenv("SMTP_PASSWORD", "abcd efgh")
    monkeypatch.setenv("ENQUIRY_EMAIL", "office@example.com")
    FakeSMTP.sent, FakeSMTP.fail = [], False
    rate_limit._recent_posts.clear()

    assert client.post("/api/submissions", json=BODY).status_code == 200
    message = FakeSMTP.sent[0]
    assert message["To"] == "office@example.com"
    assert message["Reply-To"] == "a@b.com"
    assert message["Bcc"] is None
    assert "name: A" in message.get_body(preferencelist=("plain",)).get_content()
    assert message.get_body(preferencelist=("html",)) is not None

    FakeSMTP.fail = True
    assert client.post("/api/submissions", json=BODY).status_code == 502
    rate_limit._recent_posts.clear()


def test_without_email_or_storage_the_form_says_so(client, monkeypatch):
    monkeypatch.setattr(storage, "AVAILABLE", False)
    monkeypatch.delenv("SMTP_USER", raising=False)
    assert client.post("/api/submissions", json=BODY).status_code == 503


def test_resend_is_used_when_configured(client, monkeypatch):
    import json

    sent = []

    class FakeResponse:
        def __enter__(self):
            return self

        def __exit__(self, *args):
            return False

    def fake_urlopen(request, timeout):
        sent.append(request)
        return FakeResponse()

    monkeypatch.setattr(storage, "AVAILABLE", False)
    monkeypatch.setattr(submissions.urllib.request, "urlopen", fake_urlopen)
    monkeypatch.setattr(submissions.smtplib, "SMTP_SSL", FakeSMTP)
    monkeypatch.setenv("RESEND_API_KEY", "re_test")
    monkeypatch.setenv("RESEND_FROM", "BAI <noreply@example.com>")
    monkeypatch.setenv("ENQUIRY_EMAIL", "office@example.com")
    FakeSMTP.sent, FakeSMTP.fail = [], False
    rate_limit._recent_posts.clear()

    assert client.post("/api/submissions", json=BODY).status_code == 200
    assert not FakeSMTP.sent
    request = sent[0]
    assert request.full_url == "https://api.resend.com/emails"
    assert request.get_header("Authorization") == "Bearer re_test"
    payload = json.loads(request.data)
    assert payload["to"] == ["office@example.com"]
    assert payload["from"] == "BAI <noreply@example.com>"
    assert payload["reply_to"] == "a@b.com"
    assert "name: A" in payload["text"]
    rate_limit._recent_posts.clear()


def test_template_escapes_visitor_text():
    import email_template

    html, text = email_template.render("Hi", ["<script>alert(1)</script>"], ("Go", "https://x.test/?a=1&b=2"))
    assert "<script>" not in html
    assert "&lt;script&gt;" in html
    assert "Go: https://x.test/?a=1&b=2" in text


def test_newsletter_signup(client, monkeypatch):
    import json

    from routers import newsletter

    calls = []

    class Resp:
        def __enter__(self):
            return self

        def __exit__(self, *args):
            return False

    monkeypatch.setattr(newsletter.urllib.request, "urlopen", lambda req, timeout: calls.append(req) or Resp())
    rate_limit._recent_posts.clear()

    monkeypatch.delenv("RESEND_AUDIENCE_ID", raising=False)
    assert client.get("/api/newsletter").json() == {"enabled": False}
    assert client.post("/api/newsletter", json={"email": "a@b.com", "consent": True}).status_code == 503

    monkeypatch.setenv("RESEND_API_KEY", "re_test")
    monkeypatch.setenv("RESEND_AUDIENCE_ID", "aud_1")
    assert client.post("/api/newsletter", json={"email": "bad@x", "consent": True}).status_code == 400
    assert client.post("/api/newsletter", json={"email": "a@b.com", "consent": False}).status_code == 400
    assert client.post("/api/newsletter", json={"email": "A@B.com", "consent": True}).status_code == 200
    assert calls[0].full_url == "https://api.resend.com/audiences/aud_1/contacts"
    assert json.loads(calls[0].data) == {"email": "a@b.com", "unsubscribed": False}
    rate_limit._recent_posts.clear()


def test_logo_is_attached_inline(client, monkeypatch):
    import json

    sent = []

    class Resp:
        def __enter__(self):
            return self

        def __exit__(self, *args):
            return False

    monkeypatch.setattr(storage, "AVAILABLE", False)
    monkeypatch.setattr(submissions.urllib.request, "urlopen", lambda req, timeout: sent.append(req) or Resp())
    monkeypatch.setenv("RESEND_API_KEY", "re_test")
    monkeypatch.setenv("RESEND_FROM", "BAI <noreply@example.com>")
    rate_limit._recent_posts.clear()
    assert client.post("/api/submissions", json=BODY).status_code == 200
    payload = json.loads(sent[0].data)
    assert "cid:bai-logo" in payload["html"]
    assert payload["attachments"][0]["content_id"] == "bai-logo"
    rate_limit._recent_posts.clear()

    # The SMTP route carries the same logo as an inline image.
    monkeypatch.delenv("RESEND_API_KEY")
    monkeypatch.delenv("RESEND_FROM")
    monkeypatch.setattr(submissions.smtplib, "SMTP_SSL", FakeSMTP)
    monkeypatch.setenv("SMTP_USER", "sender@example.com")
    monkeypatch.setenv("SMTP_PASSWORD", "abcdefgh")
    FakeSMTP.sent, FakeSMTP.fail = [], False
    assert client.post("/api/submissions", json=BODY).status_code == 200
    kinds = [part.get_content_type() for part in FakeSMTP.sent[0].walk()]
    assert "image/png" in kinds
    rate_limit._recent_posts.clear()
