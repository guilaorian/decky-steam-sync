"""Controller support for non-Steam games, read from the matching Steam store page and cached."""
import json
import os
import time

import decky

from .jsonfile import read
from .steampage import find, pad

# v2: matched by name and read from the store page (v1 used the search result's field).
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
        found = _lookup(t)
        if found == "retry":
            break  # rate limited or offline: stop and try the rest next time
        cache[t] = found
        time.sleep(1)
    os.makedirs(os.path.dirname(PATH), exist_ok=True)
    json.dump(cache, open(PATH, "w"))
    return {t: cache.get(t) for t in titles}
