"""Installing over a locked-down plugin folder, and leaving it alone when the release is broken."""
import os
import unittest
from unittest import mock

from steamsync import update_apply, update_health, update_install
from update_dirs import Dirs, read


class Install(Dirs):
    def test_copies_in_place_when_folder_is_read_only(self):
        os.chmod(self.plugin, 0o555)
        self.addCleanup(os.chmod, self.plugin, 0o755)
        update_install.copy_over(self.new, self.plugin)
        self.assertEqual(read(os.path.join(self.plugin, "dist/index.js")), '"new"')
        self.assertEqual(read(os.path.join(self.plugin, "plugin.json")), '"old"')

    def test_broken_release_is_not_installed(self):
        with open(os.path.join(self.new, "main.py"), "w") as f:
            f.write("raise ImportError('boom')\n")
        with mock.patch.object(update_apply.decky, "DECKY_PLUGIN_DIR", self.plugin):
            with self.assertRaisesRegex(RuntimeError, "does not import: ImportError: boom"):
                update_apply.install(self.new)
        self.assertEqual(read(os.path.join(self.plugin, "main.py")), '"old"')

    def test_this_plugin_passes_its_own_check(self):
        repo = os.path.join(os.path.dirname(__file__), "..")
        self.assertEqual(update_health.healthy(repo), (True, ""))
