"""Latest uploads for the home page "BAI on YouTube" card, read from the channel's public RSS feed."""
import logging
import time
import urllib.request
import xml.etree.ElementTree as ET

from fastapi import APIRouter

router = APIRouter()
log = logging.getLogger(__name__)

CHANNEL_ID = "UCkf26hHfuXebQ0brdMzOPGg"
FEED_URL = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"
MAX_VIDEOS = 10
CACHE_SECONDS = 1800
_NS = {"a": "http://www.w3.org/2005/Atom", "y": "http://www.youtube.com/xml/schemas/2015"}
_cache = {"at": 0.0, "videos": []}


def _fetch_videos():
    req = urllib.request.Request(FEED_URL, headers={"User-Agent": "baionline-site"})
    with urllib.request.urlopen(req, timeout=5) as res:
        root = ET.fromstring(res.read())
    return [
        {"id": e.findtext("y:videoId", namespaces=_NS), "title": e.findtext("a:title", namespaces=_NS)}
        for e in root.findall("a:entry", _NS)[:MAX_VIDEOS]
    ]


@router.get("/api/youtube")
def latest_videos():
    """Newest uploads, cached for 30 minutes. If YouTube is unreachable, the last good list (or [])."""
    if time.time() - _cache["at"] > CACHE_SECONDS:
        try:
            _cache["videos"] = _fetch_videos()
        except (OSError, ValueError) as exc:
            log.warning("YouTube feed fetch failed: %s", exc)
        _cache["at"] = time.time()
    return _cache["videos"]
