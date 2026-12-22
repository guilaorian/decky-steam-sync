"""Backend calls about the shortcuts already in Steam."""
import asyncio

import decky

from . import adopt, controller, managed, others


class ShortcutsApi:
    async def heroic_shortcuts(self, account):
        return adopt.heroic_shortcuts(decky.DECKY_USER_HOME, account)

    async def managed_shortcuts(self, account):
        return managed.managed(decky.DECKY_USER_HOME, account)

    async def other_shortcuts(self, account):
        return others.others(decky.DECKY_USER_HOME, account)

    async def controller_support(self, titles):
        return await asyncio.to_thread(controller.support, titles)
