"""Shared sliding-window rate limiter.

When UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are set the counter
lives in Redis, so it is shared across every serverless instance. Without
them it falls back to an in-process dict — still useful for local dev and
for single-process deployments, but not effective across multiple instances.

The Redis implementation uses a fixed-window counter (INCR + EXPIRE).  It is
not a perfect sliding window, but it is atomic, requires exactly one round-trip
(via a pipeline), and is good enough for anti-abuse work.  A truly precise
sliding window requires ZRANGEBYSCORE + ZADD + ZREMRANGEBYSCORE — three round
trips — which adds latency on every request.
"""

import logging
import os
import threading

log = logging.getLogger(__name__)

WINDOW_SECONDS = 600  # 10 minutes, shared with submissions.py's old constant


# ---------------------------------------------------------------------------
# Redis backend
# ---------------------------------------------------------------------------

def _redis_client():
    """Return a Redis client if credentials are present, else None.

    Import is deferred so the module loads even when upstash-redis is not
    installed (e.g. in a stripped CI environment that only runs lint).
    """
    url = os.getenv("UPSTASH_REDIS_REST_URL", "").strip()
    token = os.getenv("UPSTASH_REDIS_REST_TOKEN", "").strip()
    if not url or not token:
        return None
    try:
        from upstash_redis import Redis  # type: ignore[import]
        return Redis(url=url, token=token, allow_telemetry=False)
    except (ImportError, OSError, ValueError) as exc:  # import error or bad credentials at init time
        log.warning("Could not initialise Redis rate limiter: %s", exc)
        return None


# One client per process lifetime — HTTP connections are pooled inside the SDK.
_redis = _redis_client()


def _redis_rate_limited(key: str, now_unused: float, limit: int) -> bool:
    """Increment a per-key counter in Redis and return True when the limit is hit.

    Uses a pipeline so INCR and EXPIRE are sent in a single HTTP request.
    EXPIRE is set only on new keys (NX flag) so it is not reset by every hit.
    """
    pipe = _redis.pipeline()
    pipe.incr(key)
    pipe.expire(key, WINDOW_SECONDS, nx=True)
    count, _ = pipe.exec()
    return count > limit


# ---------------------------------------------------------------------------
# In-process fallback
# ---------------------------------------------------------------------------

_recent_posts: dict[str, list[float]] = {}
_lock = threading.Lock()
_last_sweep = 0.0


def _local_rate_limited(key: str, now: float, limit: int) -> bool:
    global _last_sweep
    cutoff = now - WINDOW_SECONDS
    with _lock:
        if now - _last_sweep > 60:
            _last_sweep = now
            for k in list(_recent_posts):
                if not any(t > cutoff for t in _recent_posts[k]):
                    del _recent_posts[k]
        hits = [t for t in _recent_posts.get(key, []) if t > cutoff]
        if len(hits) >= limit:
            _recent_posts[key] = hits
            return True
        hits.append(now)
        _recent_posts[key] = hits
        return False


# ---------------------------------------------------------------------------
# Public interface
# ---------------------------------------------------------------------------

def is_rate_limited(key: str, now: float, limit: int) -> bool:
    """Return True when *key* has exceeded *limit* hits in the current window."""
    if _redis is not None:
        try:
            return _redis_rate_limited(key, now, limit)
        except (OSError, ValueError, RuntimeError) as exc:
            log.warning("Redis rate-limit check failed, falling back to local: %s", exc)
    return _local_rate_limited(key, now, limit)
