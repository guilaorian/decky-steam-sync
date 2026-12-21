"""Controller support for non-Steam games, looked up once on Steam's store search and cached."""
import json
import os
import time
import urllib.parse
import urllib.request

import decky

from .jsonfile import read

PATH = os.path.join(decky.DECKY_PLUGIN_SETTINGS_DIR, "controller.json")


def _lookup(title):
    q = urllib.parse.quote(title)
    url = f"https://store.steampowered.com/api/storesearch/?term={q}&cc=US&l=english"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "decky-steam-sync"})
        items = json.load(urllib.request.urlopen(req, timeout=10)).get("items", [])
    except (OSError, ValueError):
        return None
    exact = [i for i in items if i.get("name", "").lower() == title.lower()]
    return (exact or items or [{}])[0].get("controller_support")


def support(titles):
    cache = read(PATH, {})
    for t in [t for t in titles if t not in cache][:200]:
        cache[t] = _lookup(t)
        time.sleep(0.3)
    os.makedirs(os.path.dirname(PATH), exist_ok=True)
    json.dump(cache, open(PATH, "w"))
    return {t: cache.get(t) for t in titles}
