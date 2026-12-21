"""Backend calls for settings and the game list."""
import decky

from . import heroic_games, plugins, prefix_games, prefixes, store
from .wine import has_umu


class SettingsApi:
    async def get_settings(self):
        return {**store.load(), "prefixes": prefixes.detect(decky.DECKY_USER_HOME), "umu": has_umu(),
                "art_plugin": plugins.steamgriddb(), "tabmaster": plugins.tabmaster(),
                "version": decky.DECKY_PLUGIN_VERSION}

    async def set_settings(self, patch):
        cfg = {**store.load(), **patch}
        store.save(cfg)
        return cfg

    async def get_games(self):
        cfg, home = store.load(), decky.DECKY_USER_HOME
        found = prefixes.detect(home)
        return heroic_games.games(home, cfg["enabled"]) + prefix_games.games(cfg, cfg["enabled"], found)
