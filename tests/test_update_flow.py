"""The check installs only newer releases, and never while a sync runs."""
import asyncio
import unittest
from unittest import mock

import helpers  # noqa: F401
from steamsync import updater


class Check(unittest.TestCase):
    def run_check(self, tag, busy):
        with mock.patch.object(updater.store, "update"), \
                mock.patch.object(updater.update_release, "latest", return_value=(tag, "https://x")), \
                mock.patch.object(updater.update_apply, "fetch"), \
                mock.patch.object(updater.update_apply, "install") as install, \
                mock.patch.object(updater.update_restart, "restart"), \
                mock.patch.object(updater.busy, "is_busy", side_effect=[busy, False]):
            asyncio.run(updater.check_once())
        return install.called

    def test_records_why_it_failed(self):
        with mock.patch.object(updater.store, "update") as update, \
                mock.patch.object(updater.update_release, "latest", side_effect=OSError("offline")):
            asyncio.run(updater.check_once())
        update.assert_called_with(update_result="Failed: offline")

    def test_installs_newer_release(self):
        self.assertTrue(self.run_check("v9.0.0", False))

    def test_waits_for_sync(self):
        self.assertFalse(self.run_check("v9.0.0", True))

    def test_skips_same_release(self):
        self.assertFalse(self.run_check("v0", False))
