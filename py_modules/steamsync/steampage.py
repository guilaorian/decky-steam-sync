"""Find a game on the Steam store by name and read its controller support from its store page."""
import json
import urllib.parse

from .net import get
from .titles import base

STORE = "https://store.steampowered.com"


def find(title):
    """The Steam app id whose store name matches the title, or None."""
    q = urllib.parse.quote(title)
    items = json.loads(get(f"{STORE}/api/storesearch/?term={q}&cc=US&l=english")).get("items", [])
    return next((i["id"] for i in items if base(i.get("name")) == base(title)), None)


def pad(appid):
    """'full' or 'partial' from the store page categories, else from the Deck rating, else None."""
    d = json.loads(get(f"{STORE}/api/appdetails?appids={appid}&filters=categories"))[str(appid)]
    cats = {c["id"] for c in (d.get("data") or {}).get("categories", [])}
    deck = json.loads(get(f"{STORE}/saleaction/ajaxgetdeckappcompatibilityreport?nAppID={appid}"))
    rating = ((deck or {}).get("results") or {}).get("resolved_category")
    return "full" if 28 in cats or rating == 3 else "partial" if 18 in cats or rating == 2 else None

