"""Steam Sync backend: lists the games the Steam side should have shortcuts for."""
import asyncio

import decky

from steamsync import art, controller, heroic_games, legacy, prefix_games, prefixes, store
from steamsync.wine import has_umu

HOME = decky.DECKY_USER_HOME


class Plugin:
    async def get_settings(self):
        cfg = store.load()
        return {**cfg, "prefixes": prefixes.detect(HOME), "umu": has_umu(),
                "art_plugin": art.steamgriddb(), "skip": legacy.skip(HOME),
                "legacy": legacy.present(HOME)}

    async def set_settings(self, patch):
        cfg = {**store.load(), **patch}
        store.save(cfg)
        return cfg

    async def get_games(self):
        cfg = store.load()
        en = cfg["enabled"]
        return heroic_games.games(HOME, en) + prefix_games.games(cfg, en)

    async def get_art(self, url, force=False):
        return art.fetch(url, force)

    async def get_controller(self):
        return controller.full(controller.load(decky.DECKY_PLUGIN_SETTINGS_DIR, HOME))

    async def refresh_controller(self, titles):
        return await asyncio.to_thread(controller.refresh, decky.DECKY_PLUGIN_SETTINGS_DIR, HOME, titles)

    async def disable_legacy(self):
        return legacy.disable(decky.DECKY_USER)
