"""SteamGridDB artwork (cover, wide cover, hero, logo) for a game title."""
import base64

from .net import get
from .sgdbapi import call, game_id

STATIC = "types=static&mimes=image/png,image/jpeg"
KINDS = {"grid": "grids/game/{}?dimensions=600x900&" + STATIC, "wide": "grids/game/{}?dimensions=920x430,460x215&" + STATIC,
         "hero": "heroes/game/{}?" + STATIC, "logo": "logos/game/{}?types=static&mimes=image/png"}


def _first(key, path):
    data = call(key, path).get("data") or []
    return base64.b64encode(get(data[0]["url"])).decode() if data else None


def art(key, title):
    try:
        gid = game_id(key, title)
        return {k: _first(key, p.format(gid)) for k, p in KINDS.items()} if gid else {}
    except (OSError, ValueError, KeyError):
        return {}
