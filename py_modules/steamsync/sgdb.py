"""SteamGridDB artwork (cover, wide cover, hero, logo) for a game title, with the user's own API key."""
import base64
import json
import urllib.parse

from .net import get

API = "https://www.steamgriddb.com/api/v2"
STATIC = "types=static&mimes=image/png,image/jpeg"
KINDS = {"grid": "grids/game/{}?dimensions=600x900&" + STATIC, "wide": "grids/game/{}?dimensions=920x430,460x215&" + STATIC,
         "hero": "heroes/game/{}?" + STATIC, "logo": "logos/game/{}?types=static&mimes=image/png"}


def _api(key, path):
    return json.loads(get(f"{API}/{path}", headers={"Authorization": f"Bearer {key}"}))


def game_id(key, title):
    found = _api(key, "search/autocomplete/" + urllib.parse.quote(title)).get("data") or []
    return found[0]["id"] if found else None


def _first(key, path):
    data = _api(key, path).get("data") or []
    return base64.b64encode(get(data[0]["url"])).decode() if data else None


def art(key, title):
    try:
        gid = game_id(key, title)
        return {k: _first(key, p.format(gid)) for k, p in KINDS.items()} if gid else {}
    except (OSError, ValueError, KeyError):
        return {}
