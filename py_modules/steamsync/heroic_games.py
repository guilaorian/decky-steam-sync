"""Turn Heroic's cached libraries into the plugin's game list."""
from .heroic import RUNNERS, config_dir
from .heroic_installed import installed
from .launch import launch
from .jsonfile import read


def _rows(cfg, file, key):
    data = read(f"{cfg}/store_cache/{file}", {})
    return data.get(key, []) if isinstance(data, dict) else data


def _game(store, runner, flat, have, g, base):
    app = g.get("app_name") or g.get("appName")
    if not app or g.get("is_dlc"):
        return None
    exe, opts = launch(flat, runner, app, base)
    return {"key": f"{store}:{app}", "store": store, "title": g.get("title"),
            "exe": exe, "opts": opts, "installed": app in have, "art": g.get("art_square")}


def games(home, enabled, base=None):
    cfg, flat = config_dir(home, base)
    out = []
    for store, runner, file, key in RUNNERS if cfg else []:
        if enabled.get(store):
            have = installed(cfg, runner)
            out += [_game(store, runner, flat, have, g, base) for g in _rows(cfg, file, key)]
    return [g for g in out if g]
