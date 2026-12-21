"""Games from the Ubisoft, EA and Battle.net lists, with their launch commands."""
from . import ubisoft
from .storeprefix import pick
from .wine import launch

URLS = {"Ubisoft": "uplay://launch/{}/0", "EA": "origin2://game/launch?offerIds={}",
        "Battle.net": "battlenet://{}"}


def _row(store, prefix, g):
    exe, opts = launch(prefix, URLS[store].format(g["id"]))
    return {"key": f"{store}:{g['id']}", "store": store, "title": g["title"],
            "exe": exe, "opts": opts, "installed": False, "art": None}


def games(cfg, enabled, found=()):
    """found: detected prefixes, used when a store's launcher isn't in the chosen one."""
    pre = {s: pick(s, cfg["prefix"], found) for s in URLS}
    lists = {"Ubisoft": ubisoft.games(pre["Ubisoft"]) + cfg["ubisoft"], "EA": cfg["ea"], "Battle.net": cfg["bnet"]}
    return [_row(s, pre[s], g) for s, gs in lists.items() if enabled.get(s) and pre[s] for g in gs]
