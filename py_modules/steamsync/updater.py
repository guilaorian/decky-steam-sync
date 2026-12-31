"""Installs a newer Steam Sync from GitHub. Settings are written on the event loop only, never a thread."""
import asyncio
import time

import decky

from . import busy, store, update_apply, update_release, update_restart, update_version

HOURS = 6
log = lambda text: decky.logger.info(f"Steam Sync update: {text}")


def record(result):
    store.update(update_result=result)
    log(result)


async def check_once():
    store.update(last_update_check=int(time.time()), update_result="")
    try:
        await _update()
    except Exception as e:
        record("Failed: " + (str(e).strip() or type(e).__name__).splitlines()[-1])


async def _update():
    found = await asyncio.to_thread(update_release.latest)
    if not found:
        return record(f"Failed: the newest release has no {update_release.ZIP}")
    if not update_release.newer(found[0], update_version.installed()):
        return record("Up to date")
    await _apply(*found)


async def _apply(tag, url):
    staged = await asyncio.to_thread(update_apply.fetch, url)
    if busy.is_busy():
        return record(f"{tag} waits for a later check, a sync was running")
    await asyncio.to_thread(update_apply.install, staged)
    store.update(updated_to=tag)
    record("Updated")
    await _restart(tag)


async def _restart(tag):
    while busy.is_busy():
        await asyncio.sleep(30)
    if not update_restart.restart():
        log(f"installed {tag}; it loads at the next reboot")
