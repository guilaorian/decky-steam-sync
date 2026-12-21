"""Library artwork (cover, hero, logo, wide cover, icon) from the Steam store page whose name matches a title."""
import base64
import os

from .net import get
from .steamassets import urls
from .steampage import find


def _b64(url):
    try:
        return base64.b64encode(get(url, 20)).decode()
    except OSError:
        return None  # this one image is missing; the rest still apply


def _icon(appid, url, folder):
    """Save the icon to disk (Steam takes shortcut icons as a file path) and return the path."""
    path = os.path.join(folder, f"{appid}.jpg")
    os.makedirs(folder, exist_ok=True)
    with open(path, "wb") as f:
        f.write(get(url))
    return path


def art(title, folder):
    """{grid, hero, logo, wide: base64, icon: path}; {} when no Steam game has this name."""
    appid = find(title)
    u = urls(appid) if appid else {}
    return {k: (_icon(appid, v, folder) if k == "icon" else _b64(v)) for k, v in u.items()}
