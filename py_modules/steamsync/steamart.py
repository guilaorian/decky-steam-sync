"""Library artwork (cover, hero, logo, wide cover, icon) from the Steam store page whose name matches a title."""
import base64
import json
import os
import urllib.parse

from .net import get
from .steampage import find

CDN = "https://shared.akamai.steamstatic.com/store_item_assets/"
ICON = "https://cdn.akamai.steamstatic.com/steamcommunity/public/images/apps/{}/{}.jpg"
FILES = {"grid": "library_capsule_2x", "hero": "library_hero", "logo": "library_logo", "wide": "header"}
FALLBACK = {"library_logo": "logo.png"}  # older games list no logo asset but still have one at this name


def _assets(appid):
    q = {"ids": [{"appid": appid}], "context": {"language": "english", "country_code": "US"},
         "data_request": {"include_assets": True}}
    url = "https://api.steampowered.com/IStoreBrowseService/GetItems/v1?input_json=" + urllib.parse.quote(json.dumps(q))
    return json.loads(get(url))["response"]["store_items"][0].get("assets") or {}


def _b64(url):
    try:
        return base64.b64encode(get(url, 20)).decode()
    except OSError:
        return None  # this one image is missing; the rest still apply


def _icon(appid, name, folder):
    """Save the store icon to disk (Steam takes shortcut icons as a file path) and return the path."""
    if not name:
        return None
    path = os.path.join(folder, f"{appid}.jpg")
    os.makedirs(folder, exist_ok=True)
    with open(path, "wb") as f:
        f.write(get(ICON.format(appid, name)))
    return path


def art(title, folder):
    """{grid, hero, logo, wide: base64, icon: path}; {} when no Steam game has this name."""
    appid = find(title)
    if not appid:
        return {}
    a = _assets(appid)
    fmt = CDN + a.get("asset_url_format", f"steam/apps/{appid}/${{FILENAME}}")
    out = {k: _b64(fmt.replace("${FILENAME}", a.get(n) or FALLBACK.get(n, ""))) for k, n in FILES.items()
           if a.get(n) or n in FALLBACK}
    return {**out, "icon": _icon(appid, a.get("community_icon"), folder)}
