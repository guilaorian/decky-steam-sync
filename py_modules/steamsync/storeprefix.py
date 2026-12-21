"""Pick the Wine prefix each store's launcher is installed in (Faugus gives each its own)."""
import os

LAUNCHERS = {"Ubisoft": "drive_c/Program Files (x86)/Ubisoft/Ubisoft Game Launcher/UbisoftConnect.exe",
             "EA": "drive_c/Program Files/Electronic Arts/EA Desktop",
             "Battle.net": "drive_c/Program Files (x86)/Battle.net/Battle.net.exe"}


def has(prefix, store):
    return bool(prefix) and os.path.exists(os.path.join(prefix, LAUNCHERS[store]))


def pick(store, chosen, found):
    """The chosen prefix if the launcher is there, else the first detected one that has it, else the chosen one."""
    if has(chosen, store):
        return chosen
    return next((p for p in found if has(p, store)), chosen)
