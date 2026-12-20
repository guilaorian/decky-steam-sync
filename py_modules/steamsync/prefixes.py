"""Find Wine prefixes that may hold Ubisoft Connect, EA app or Battle.net."""
import glob
import os

PATTERNS = ["Faugus/*", ".local/share/Steam/steamapps/compatdata/*/pfx",
            "Games/Heroic/Prefixes/*", "Games/Heroic/Prefixes/default/*",
            ".local/share/lutris/prefixes/*", ".local/share/bottles/bottles/*", ".wine"]


def detect(home):
    found = []
    for pat in PATTERNS:
        for p in sorted(glob.glob(os.path.join(home, pat))):
            if os.path.isdir(os.path.join(p, "drive_c")):
                found.append(p)
    return found
