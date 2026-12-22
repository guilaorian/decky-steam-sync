"""Faugus Launcher games: what a "faugus-launcher --game x" shortcut really runs."""
import json
import os
import re

GAMES = ".local/share/faugus-launcher/games.json"


def games(home):
    """{game id: path of the game's exe}."""
    try:
        return {g.get("gameid"): g.get("path", "") for g in json.load(open(os.path.join(home, GAMES)))}
    except (OSError, ValueError):
        return {}


def target(exe, opts, faugus):
    game = re.search(r"--game\W+([\w.-]+)", opts)
    return faugus.get(game[1], exe) if game and "faugus" in exe else f"{exe} {opts}".strip()
