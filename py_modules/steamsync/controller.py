"""Titles with full controller support, cached; seeded from the old scripts' cache."""
import json
import os
import time

from .jsonfile import read
from .storesearch import lookup


def _path(cfg_dir):
    return os.path.join(cfg_dir, "controller.json")


def load(cfg_dir, home):
    return read(_path(cfg_dir), None) or read(os.path.join(home, ".cache/ssync/controller.json"), {})


def full(cache):
    return [t for t, v in cache.items() if v == "full"]


def refresh(cfg_dir, home, titles):
    cache = load(cfg_dir, home)
    for t in (t for t in titles if t not in cache):
        found = lookup(t)  # None = network error: leave it out so the next run retries
        if found is not None:
            cache[t] = found
        time.sleep(0.4)
    os.makedirs(cfg_dir, exist_ok=True)
    with open(_path(cfg_dir), "w") as f:
        json.dump(cache, f)
    return full(cache)
