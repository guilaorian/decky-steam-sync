"""Ubisoft games, read best-effort from the client's local configuration cache."""
import os
import re

SUB = "drive_c/Program Files (x86)/Ubisoft/Ubisoft Game Launcher/cache/configuration/configurations"
NAME = re.compile(r"^\s*name:\s*(.+)$", re.M)
UID = re.compile(r"(?:launch_id|uplay_id):\s*(\d+)")


def _blocks(path):
    with open(path, "rb") as f:
        return re.split(r"\n(?=root:)", f.read().decode("latin-1"))


def games(prefix):
    path = os.path.join(prefix or "", SUB)
    if not prefix or not os.path.isfile(path):
        return []
    out = []
    for b in _blocks(path):
        name, uid = NAME.search(b), UID.search(b)
        if name and uid and "start_game" in b:
            out.append({"title": name.group(1).strip("\"' "), "id": uid.group(1)})
    return out
