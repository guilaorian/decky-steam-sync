"""Plugin settings: one JSON file in Decky's settings dir."""
import json
import os

import decky

STORES = ["Epic", "GOG", "Amazon", "Ubisoft", "EA", "Battle.net"]
DEFAULTS = {"enabled": {s: True for s in STORES}, "prefix": "",
            "ea": [], "bnet": [], "ubisoft": [], "created": {}, "last_sync": 0,
            "skip": [], "badges": True, "arted": [], "sgdb_key": "", "synced_version": "",
            "onboarded": False,
            "busy_since": 0, "last_update_check": 0, "updated_to": "", "update_result": ""}


def _path():
    return os.path.join(decky.DECKY_PLUGIN_SETTINGS_DIR, "settings.json")


def load():
    try:
        with open(_path()) as f:
            return {**json.loads(json.dumps(DEFAULTS)), **json.load(f)}
    except (OSError, ValueError):
        return json.loads(json.dumps(DEFAULTS))


def update(**fields):
    save({**load(), **fields})


def save(data):
    os.makedirs(os.path.dirname(_path()), exist_ok=True)
    with open(_path(), "w") as f:
        json.dump(data, f)
