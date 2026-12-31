"""Whether a sync is running now, so an update waits for it. A flag older than 30 minutes is ignored."""
import time

from . import store

STALE = 30 * 60


def set_busy(on):
    store.update(busy_since=int(time.time()) if on else 0)


def is_busy():
    since = store.load().get("busy_since", 0)
    return bool(since) and time.time() - since < STALE
