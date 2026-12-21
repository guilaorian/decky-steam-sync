"""Steam Sync backend: lists the games the Steam side should have shortcuts for."""
import asyncio
import os

import decky

from steamsync import adopt, others, art, controller, sgdb, steamart, heroic_games, prefix_games, prefixes, store
from steamsync.wine import has_umu


class Plugin:
    async def get_settings(self):
        cfg = store.load()
        return {**cfg, "prefixes": prefixes.detect(decky.DECKY_USER_HOME), "umu": has_umu(),
                "art_plugin": art.steamgriddb(), "tabmaster": art.tabmaster(),
                "version": decky.DECKY_PLUGIN_VERSION}

    async def set_settings(self, patch):
        cfg = {**store.load(), **patch}
        store.save(cfg)
        return cfg

    async def get_games(self):
        cfg = store.load()
        en = cfg["enabled"]
        return heroic_games.games(decky.DECKY_USER_HOME, en) + prefix_games.games(cfg, en)

    async def get_art(self, url):
        return await asyncio.to_thread(art.fetch, url)

    async def heroic_shortcuts(self, account):
        return adopt.heroic_shortcuts(decky.DECKY_USER_HOME, account)

    async def other_shortcuts(self, account):
        return others.others(decky.DECKY_USER_HOME, account)

    async def controller_support(self, titles):
        return await asyncio.to_thread(controller.support, titles)

    async def steam_art(self, title):
        """Art from the matching Steam store page; None when Steam could not be reached (retry later)."""
        try:
            return await asyncio.to_thread(steamart.art, title, os.path.join(decky.DECKY_PLUGIN_SETTINGS_DIR, "icons"))
        except (OSError, ValueError, KeyError, IndexError):
            return None

    async def sgdb_art(self, title):
        key = store.load().get("sgdb_key", "")
        return await asyncio.to_thread(sgdb.art, key, title) if key else {}
