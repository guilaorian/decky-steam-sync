"""Backend calls for settings and the game list."""
import decky

from . import heroic_games, peruser, plugins, prefix_games, prefixes, store
from .wine import has_umu


class SettingsApi:
    async def get_settings(self, account=None):
        return {**peruser.view(store.load(), account), "prefixes": prefixes.detect(decky.DECKY_USER_HOME),
                "umu": has_umu(), "art_plugin": plugins.steamgriddb(), "tabmaster": plugins.tabmaster(),
                "version": decky.DECKY_PLUGIN_VERSION}

    async def set_settings(self, patch, account=None):
        cfg = peruser.write(store.load(), patch, account)
        store.save(cfg)
        return peruser.view(cfg, account)

    async def get_games(self, account=None):
        cfg, home = peruser.view(store.load(), account), decky.DECKY_USER_HOME
        found, base = prefixes.detect(home), cfg.get("heroic_config", {}).get(str(account))
        return heroic_games.games(home, cfg["enabled"], base) + prefix_games.games(cfg, cfg["enabled"], found)
