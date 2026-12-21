"""The user's own non-Steam shortcuts (not Heroic ones): what each launches and which images it lacks."""
import glob
import os

from . import faugus
from .vdf import rows

GRID = {"grid": "{}p", "hero": "{}_hero", "logo": "{}_logo", "wide": "{}"}


def _missing(grid, r):
    have = [k for k, n in GRID.items() if glob.glob(os.path.join(grid, n.format(r.get("appid")) + ".*"))]
    return [k for k in GRID if k not in have] + ([] if r.get("icon") else ["icon"])


def _row(r, games, grid):
    exe, opts = r.get("Exe", "").strip('"'), r.get("LaunchOptions", "")
    return [r.get("appid"), r.get("AppName") or r.get("appname"), faugus.target(exe, opts, games), _missing(grid, r)]


def others(home, account):
    """[[appid, name, launch target, missing image kinds]] for every shortcut not launched through Heroic."""
    cfg = os.path.join(home, ".local/share/Steam/userdata", str(account), "config")
    games = faugus.games(home)
    return [_row(r, games, os.path.join(cfg, "grid")) for r in rows(os.path.join(cfg, "shortcuts.vdf"))
            if "heroic://launch" not in r.get("LaunchOptions", "")]
