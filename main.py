"""Steam Sync backend: Decky calls the methods these classes provide."""
from steamsync.api_art import ArtApi
from steamsync.api_settings import SettingsApi
from steamsync.api_shortcuts import ShortcutsApi
from steamsync.api_update import UpdateApi


class Plugin(SettingsApi, ShortcutsApi, ArtApi, UpdateApi):
    pass
