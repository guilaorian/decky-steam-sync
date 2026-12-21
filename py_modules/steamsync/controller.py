"""Controller support for non-Steam games, from matching Steam store pages, cached."""
import os
import time

import decky

from .jsonfile import read, write
from .steampage import find, pad

PATH = os.path.join(decky.DECKY_PLUGIN_SETTINGS_DIR, "controller-v2.json")


def _lookup(title):
    try:
        appid = find(title)
        return pad(appid) if appid else None
    except (OSError, ValueError, KeyError):
        return "retry"


def support(titles):
    cache = read(PATH, {})
    for t in [t for t in titles if t not in cache][:150]:
        if (found := _lookup(t)) == "retry":
            break  # rate limited or offline: stop and try the rest next time
        cache[t] = found
        time.sleep(1)
    write(PATH, cache)
    return {t: cache.get(t) for t in titles}
