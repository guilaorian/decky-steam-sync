"""Which release counts as newer, and what a release zip must hold."""
import os
import tempfile
import unittest
import zipfile

import helpers  # noqa: F401
from steamsync import update_release, update_zip


class Release(unittest.TestCase):
    def test_newer_tag_only(self):
        self.assertTrue(update_release.newer("v0.7.29", "0.7.28"))
        for tag in ["v0.7.28", "v0.7.27", "nightly"]:
            self.assertFalse(update_release.newer(tag, "0.7.28"))

    def test_zip_must_hold_plugin_files(self):
        tmp = tempfile.mkdtemp()
        zp = os.path.join(tmp, "a.zip")
        with zipfile.ZipFile(zp, "w") as z:
            z.writestr("Steam Sync/main.py", "x")
        with self.assertRaises(ValueError):
            update_zip.unpack(zp, os.path.join(tmp, "out"))
        with zipfile.ZipFile(zp, "w") as z:
            for name in ["plugin.json", "main.py", "dist/index.js"]:
                z.writestr("Steam Sync/" + name, "x")
        self.assertTrue(update_zip.unpack(zp, os.path.join(tmp, "out2")).endswith("Steam Sync"))
