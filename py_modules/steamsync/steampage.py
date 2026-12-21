"""Find a game on the Steam store by name and read its controller support from its store page."""
import json
import re
import urllib.parse

from .net import get

STORE = "https://store.steampowered.com"
EDITION = re.compile(r"\b(director'?s cut|definitive edition|game of the year edition|goty edition|goty|"
                     r"complete edition|deluxe edition|enhanced edition|enhanced|remastered|special edition|"
                     r"ultimate edition|anniversary edition|standard edition|digital deluxe|edition)\b")


def base(title):
    """Same title normalisation as src/match.ts, so 'ABZU™' matches 'ABZÛ' style variants."""
    t = (title or "").lower().replace("&", "and")
    t = EDITION.sub("", re.sub(r"\(.*?\)", "", re.sub("[™®©]", "", t)))
    return re.sub("[^a-z0-9]", "", t)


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
