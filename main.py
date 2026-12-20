"""Steam Sync backend: lists the games the Steam side should have shortcuts for."""
import decky

from steamsync import art, heroic_games, prefix_games, prefixes, store
from steamsync.wine import has_umu


class Plugin:
    async def get_settings(self):
        cfg = store.load()
        return {**cfg, "prefixes": prefixes.detect(decky.DECKY_USER_HOME), "umu": has_umu(),
                "art_plugin": art.steamgriddb()}

    async def set_settings(self, patch):
        cfg = {**store.load(), **patch}
        store.save(cfg)
        return cfg

    async def get_games(self):
        cfg = store.load()
        en = cfg["enabled"]
        return heroic_games.games(decky.DECKY_USER_HOME, en) + prefix_games.games(cfg, en)

    async def get_art(self, url):
        return art.fetch(url)
