"""Which GitHub release is the newest, and where its Steam-Sync.zip is."""
import json

from .net import get

API = "https://api.github.com/repos/guilaorian/decky-steam-sync/releases/latest"
ZIP = "Steam-Sync.zip"


def parse(version):
    return tuple(int(part) for part in version.lstrip("v").split("."))


def newer(tag, current):
    try:
        return parse(tag) > parse(current)
    except ValueError:
        return False


def latest():
    """(tag, zip url) of the newest release, or None when GitHub gives no usable zip."""
    rel = json.loads(get(API, timeout=20, headers={"Accept": "application/vnd.github+json"}))
    url = next((a.get("browser_download_url", "") for a in rel.get("assets", []) if a.get("name") == ZIP), "")
    return (rel["tag_name"], url) if url.startswith("https://") else None
