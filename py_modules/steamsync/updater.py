"""Installs a newer Steam Sync from GitHub. Settings are written on the event loop only, never a thread."""
import asyncio
import time

import decky

from . import busy, store, update_apply, update_release, update_restart, update_version

HOURS = 6
log = lambda text: decky.logger.info(f"Steam Sync update: {text}")


async def check_once():
    store.update(last_update_check=int(time.time()))
    found = await asyncio.to_thread(update_release.latest)
    if not found or not update_release.newer(found[0], update_version.installed()):
        return log("already on the newest release")
    tag, staged = found[0], await asyncio.to_thread(update_apply.fetch, found[1])
    if busy.is_busy():
        return log(f"{tag} waits until the running sync ends")
    if await asyncio.to_thread(update_apply.install, staged):
        store.update(updated_to=tag)
        await _restart(tag)


async def _restart(tag):
    while busy.is_busy():
        await asyncio.sleep(30)
    if not update_restart.restart():
        log(f"installed {tag}; it loads at the next reboot")
