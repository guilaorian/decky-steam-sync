"""Ask the Steam store how well a game supports controllers."""
import json
import urllib.parse
import urllib.request

API = "https://store.steampowered.com/api/storesearch/?cc=GB&l=english&term="


def lookup(title):
    try:
        with urllib.request.urlopen(API + urllib.parse.quote(title), timeout=15) as r:
            items = json.load(r).get("items", [])
    except (OSError, ValueError):
        return None
    same = [i for i in items if i.get("name", "").lower() == title.lower()]
    return (same or items or [{}])[0].get("controller_support", "")
