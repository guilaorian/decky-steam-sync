"""SteamGridDB API calls with the user's own key."""
import json
import urllib.parse

from .net import get

API = "https://www.steamgriddb.com/api/v2"


def call(key, path):
    return json.loads(get(f"{API}/{path}", headers={"Authorization": f"Bearer {key}"}))


def game_id(key, title):
    found = call(key, "search/autocomplete/" + urllib.parse.quote(title)).get("data") or []
    return found[0]["id"] if found else None
