"""Where a Steam game's library images live on Steam's CDN."""
import json
import urllib.parse

from .net import get

CDN = "https://shared.akamai.steamstatic.com/store_item_assets/"
ICON = "https://cdn.akamai.steamstatic.com/steamcommunity/public/images/apps/{}/{}.jpg"
FILES = {"grid": "library_capsule_2x", "hero": "library_hero", "logo": "library_logo", "wide": "header"}
FALLBACK = {"library_logo": "logo.png"}  # older games list no logo asset but still have one at this name


def _assets(appid):
    q = {"ids": [{"appid": appid}], "context": {"language": "english", "country_code": "US"},
         "data_request": {"include_assets": True}}
    url = "https://api.steampowered.com/IStoreBrowseService/GetItems/v1?input_json=" + urllib.parse.quote(json.dumps(q))
    return json.loads(get(url))["response"]["store_items"][0].get("assets") or {}


def urls(appid):
    """{grid, hero, logo, wide, icon: url} for the images this game has."""
    a = _assets(appid)
    fmt = CDN + a.get("asset_url_format", f"steam/apps/{appid}/${{FILENAME}}")
    out = {k: fmt.replace("${FILENAME}", a.get(n) or FALLBACK[n]) for k, n in FILES.items() if a.get(n) or n in FALLBACK}
    return {**out, "icon": ICON.format(appid, a["community_icon"])} if a.get("community_icon") else out
