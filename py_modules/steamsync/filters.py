"""Heroic entries that are not games to add: extras, demos and EA/Ubisoft-managed titles."""
import re

JUNK = re.compile(r"soundtrack|\bost\b|art ?book|content$|wallpaper|\bdemo\b|\(beta\)", re.I)


def skipped(g):
    managed = g.get("isEAManaged") or g.get("isUbisoftManaged")
    return bool(managed or JUNK.search((g.get("title") or "").strip()))
