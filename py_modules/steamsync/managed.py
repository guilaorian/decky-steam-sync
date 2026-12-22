"""Shortcuts that open a store link the plugin uses (Heroic, Ubisoft, EA, Battle.net)."""
import os

from .vdf import shortcuts

LINKS = ("heroic://launch", "uplay://launch", "origin2://game", "battlenet://")


def managed(home, account):
    path = os.path.join(home, ".local/share/Steam/userdata", str(account), "config/shortcuts.vdf")
    return [[appid, name, opts] for appid, (name, opts) in shortcuts(path).items()
            if name and any(link in opts for link in LINKS)]
