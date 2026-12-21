"""Backend calls that fetch artwork."""
import asyncio
import os

import decky

from . import art, sgdb, steamart, store


class ArtApi:
    async def get_art(self, url):
        return await asyncio.to_thread(art.fetch, url)

    async def steam_art(self, title):
        """Art from the matching Steam store page; None when Steam could not be reached (retry later)."""
        icons = os.path.join(decky.DECKY_PLUGIN_SETTINGS_DIR, "icons")
        try:
            return await asyncio.to_thread(steamart.art, title, icons)
        except (OSError, ValueError, KeyError, IndexError):
            return None

    async def sgdb_art(self, title):
        key = store.load().get("sgdb_key", "")
        return await asyncio.to_thread(sgdb.art, key, title) if key else {}
