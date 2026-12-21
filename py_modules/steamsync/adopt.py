"""Shortcuts that already launch through Heroic (made by hand or by older tools)."""
import os

from .vdf import shortcuts


def heroic_shortcuts(home, account):
    path = os.path.join(home, ".local/share/Steam/userdata", str(account), "config/shortcuts.vdf")
    rows = shortcuts(path).items()
    return [[appid, name, opts] for appid, (name, opts) in rows if name and "heroic://launch" in opts]
