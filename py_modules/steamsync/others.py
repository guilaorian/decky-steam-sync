"""The user's own non-Steam shortcuts (not Heroic ones): what each really launches and which images it lacks."""
import glob
import json
import os
import re

from .vdf import rows

FAUGUS = ".local/share/faugus-launcher/games.json"
GRID = {"grid": "{}p", "hero": "{}_hero", "logo": "{}_logo", "wide": "{}"}


def _faugus(home):
    """Faugus launches games by id ("--game x"); map each id to the game's real path."""
    try:
        return {g.get("gameid"): g.get("path", "") for g in json.load(open(os.path.join(home, FAUGUS)))}
    except (OSError, ValueError):
        return {}


def _target(exe, opts, faugus):
    game = re.search(r"--game\s+(\S+)", opts)
    return faugus.get(game[1], exe) if game and "faugus" in exe else f"{exe} {opts}".strip()


def _missing(grid, r):
    have = [k for k, n in GRID.items() if glob.glob(os.path.join(grid, n.format(r.get("appid")) + ".*"))]
    return [k for k in GRID if k not in have] + ([] if r.get("icon") else ["icon"])


def others(home, account):
    """[[appid, name, launch target, missing image kinds]] for every shortcut not launched through Heroic."""
    cfg = os.path.join(home, ".local/share/Steam/userdata", str(account), "config")
    faugus = _faugus(home)
    return [[r.get("appid"), r.get("AppName") or r.get("appname"),
             _target(r.get("Exe", "").strip('"'), r.get("LaunchOptions", ""), faugus), _missing(os.path.join(cfg, "grid"), r)]
            for r in rows(os.path.join(cfg, "shortcuts.vdf")) if "heroic://launch" not in r.get("LaunchOptions", "")]
