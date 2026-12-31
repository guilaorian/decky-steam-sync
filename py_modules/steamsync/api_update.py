"""Backend calls for Steam Sync's own updater: the sync-busy flag from the panel, and the 6-hourly check."""
import asyncio

import decky

from . import busy, updater


class UpdateApi:
    async def _main(self):
        """Decky runs this on plugin load: check now, then every few hours. Works even if the panel crashed."""
        while True:
            try:
                await updater.check_once()
            except Exception as e:
                decky.logger.error(f"Steam Sync update check failed: {e}")
            await asyncio.sleep(updater.HOURS * 3600)

    async def set_busy(self, on):
        busy.set_busy(on)
