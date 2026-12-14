"""The one branded layout every email from the site uses.

Modern email design, kept inside what mail apps can render: a blue gradient
header with the BAI logo on a white badge, a large heading, a tinted details
panel, a pill button and a dark footer. It adapts to dark mode and phone width,
and carries a hidden preheader line for the inbox preview. Mail apps ignore most
CSS, so this is a table layout with inline styles and system-font fallbacks.

render() returns (html, text): send both. The logo is attached to the message
(LOGO_CID) rather than linked, because many mail apps block remote images.
"""

import base64
import os
from html import escape

from data import content as site_content

LOGO_CID = "bai-logo"
LOGO_PATH = os.path.join(os.path.dirname(__file__), "data", "email-logo.png")

BLUE = "#1a73e8"
BLUE_DARK = "#1557b0"
BLUE_SOFT = "#8ab4f8"
TINT = "#e8f0fe"
PAGE = "#eef4fc"
BORDER = "#dfe8f7"
INK = "#0b0f19"
BODY = "#3c4043"
MUTED = "#5f6368"

HEADING_FONT = "Outfit,'Segoe UI',Helvetica,Arial,sans-serif"
BODY_FONT = "Inter,'Segoe UI',Helvetica,Arial,sans-serif"


def site_url() -> str:
    return (os.getenv("SITE_URL", "").strip() or "https://www.baipune.org").rstrip("/")


def logo_bytes() -> bytes:
    with open(LOGO_PATH, "rb") as handle:
        return handle.read()


def logo_base64() -> str:
    return base64.b64encode(logo_bytes()).decode("ascii")


def render(heading: str, paragraphs: list[str], button: tuple[str, str] | None = None,
           footer_note: str = "", rows: list[tuple[str, str]] | None = None,
           label: str = "", logo_src: str = f"cid:{LOGO_CID}") -> tuple[str, str]:
    """Build one email. `button` is (label, url); `label` is the small tag above
    the heading; `logo_src` is the image address (the default points at the
    attached logo). Every string is HTML-escaped, so visitor-supplied text (a
    name, say) cannot inject markup."""
    site = site_url()
    office = site_content.CONTACT_DATA["office"]
    phones = " / ".join(office["tel"])
    preheader = (paragraphs[1] if len(paragraphs) > 1 else paragraphs[0] if paragraphs else heading)[:120]

    label_html = (
        f'<p style="margin:0 0 14px;"><span class="tag" style="display:inline-block;background:{TINT};color:{BLUE_DARK};'
        f'font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:6px 14px;'
        f'border-radius:999px;">{escape(label)}</span></p>'
        if label else ""
    )
    body_html = "".join(
        f'<p class="body" style="margin:0 0 16px;font-size:16px;line-height:1.7;color:{BODY};">{escape(p)}</p>'
        for p in paragraphs
    )
    rows_html = ""
    if rows:
        cells = "".join(
            f'<tr><td class="muted rowline" style="padding:11px 16px 11px 0;font-size:13px;color:{MUTED};vertical-align:top;'
            f'white-space:nowrap;border-bottom:1px solid {BORDER};">{escape(name)}</td>'
            f'<td class="ink rowline" style="padding:11px 0;font-size:15px;color:{INK};border-bottom:1px solid {BORDER};'
            f'word-break:break-word;">{escape(value).replace(chr(10), "<br>")}</td></tr>'
            for name, value in rows
        )
        rows_html = (
            f'<table role="presentation" width="100%" cellspacing="0" cellpadding="0" class="panel" '
            f'style="margin:6px 0 22px;background:{PAGE};border-radius:16px;">'
            f'<tr><td style="padding:6px 20px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0">{cells}</table></td></tr></table>'
        )
    button_html = ""
    if button:
        text, url = button
        button_html = (
            f'<table role="presentation" cellspacing="0" cellpadding="0" style="margin:26px 0 6px;"><tr>'
            f'<td style="border-radius:999px;background:{BLUE};"><a href="{escape(url, quote=True)}" '
            f'style="display:inline-block;color:#ffffff;text-decoration:none;font-weight:700;font-size:16px;'
            f'padding:14px 32px;border-radius:999px;">{escape(text)} &rarr;</a></td></tr></table>'
        )
    note_html = (
        f'<p class="muted" style="margin:20px 0 0;font-size:13px;line-height:1.6;color:{MUTED};">{escape(footer_note)}</p>'
        if footer_note else ""
    )
    html = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark">
<title>{escape(heading)}</title>
<style>
@media (max-width:620px){{.wrap{{padding:12px 6px !important}}.pad{{padding-left:20px !important;padding-right:20px !important}}h1{{font-size:24px !important}}}}
@media (prefers-color-scheme:dark){{
body,.page{{background:#0b0f19 !important}}
.card{{background:#161b27 !important;border-color:#262d3d !important}}
h1,.ink{{color:#f1f3f4 !important}}
.body{{color:#c4c7cc !important}}
.muted{{color:#9aa0a6 !important}}
.panel{{background:#0f1420 !important}}
.rowline{{border-color:#262d3d !important}}
.tag{{background:#1c2a44 !important;color:#8ab4f8 !important}}
}}
</style></head>
<body class="page" style="margin:0;padding:0;background:{PAGE};font-family:{BODY_FONT};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;color:{PAGE};">{escape(preheader)}&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" class="page" style="background:{PAGE};">
<tr><td align="center" class="wrap" style="padding:28px 12px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;">
<tr><td style="background:{BLUE};background-image:linear-gradient(135deg,{BLUE} 0%,{BLUE_DARK} 100%);border-radius:24px 24px 0 0;" class="pad">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td class="pad" style="padding:26px 32px;">
<table role="presentation" cellspacing="0" cellpadding="0"><tr>
<td style="padding-right:16px;vertical-align:middle;"><table role="presentation" cellspacing="0" cellpadding="0"><tr><td style="background:#ffffff;border-radius:50%;padding:5px;"><img src="{escape(logo_src, quote=True)}" width="60" height="60" alt="BAI logo" style="display:block;border:0;width:60px;height:60px;border-radius:50%;"></td></tr></table></td>
<td style="vertical-align:middle;font-family:{HEADING_FONT};">
<div style="font-size:16px;font-weight:700;line-height:1.25;color:#ffffff;letter-spacing:.3px;">BUILDERS ASSOCIATION OF INDIA</div>
<div style="font-size:13px;line-height:1.5;color:#d2e3fc;">Pune Centre &middot; Estd. 1941</div>
</td></tr></table></td></tr></table></td></tr>
<tr><td class="card pad" style="background:#ffffff;border:1px solid {BORDER};border-top:0;border-bottom:0;padding:34px 32px 30px;">
{label_html}<h1 class="ink" style="margin:0 0 18px;font-family:{HEADING_FONT};font-size:28px;line-height:1.2;color:{INK};">{escape(heading)}</h1>
{body_html}{rows_html}{button_html}{note_html}
</td></tr>
<tr><td style="background:{INK};border-radius:0 0 24px 24px;padding:26px 32px;font-size:13px;line-height:1.75;color:#c4c7cc;" class="pad">
<div style="font-family:{HEADING_FONT};font-size:15px;font-weight:700;color:#ffffff;margin-bottom:6px;">Builders Association of India &ndash; Pune Centre</div>
{escape(office["address"])}<br>
Tel: {escape(phones)}<br>
<a href="mailto:{escape(office["email"], quote=True)}" style="color:{BLUE_SOFT};text-decoration:none;">{escape(office["email"])}</a>
&nbsp;&middot;&nbsp;
<a href="{escape(site, quote=True)}" style="color:{BLUE_SOFT};text-decoration:none;">{escape(site.replace("https://", "").replace("http://", ""))}</a>
</td></tr>
</table></td></tr></table></body></html>"""

    text_lines = [heading, "", *[line for p in paragraphs for line in (p, "")]]
    if rows:
        text_lines += [f"{name}: {value}" for name, value in rows] + [""]
    if button:
        text_lines += [f"{button[0]}: {button[1]}", ""]
    if footer_note:
        text_lines += [footer_note, ""]
    text_lines += [
        "Builders Association of India - Pune Centre",
        office["address"],
        f"Tel: {phones}",
        f"{office['email']} | {site}",
    ]
    return html, "\n".join(text_lines)
