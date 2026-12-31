"""A copy that fails half way puts the old plugin back."""
import os
import shutil
import unittest
from unittest import mock

from steamsync import update_apply, update_health, update_install
from update_dirs import Dirs, read


class Rollback(Dirs):
    def test_failed_copy_rolls_back(self):
        real = shutil.copyfile

        def fail_on_new_bundle(src, dst, **options):
            if src == os.path.join(self.new, "dist", "index.js"):
                raise OSError("disk full")
            return real(src, dst, **options)

        with mock.patch.object(update_apply.decky, "DECKY_PLUGIN_DIR", self.plugin), \
                mock.patch.object(update_apply, "BACKUP", os.path.join(self.tmp, "backup")), \
                mock.patch.object(update_health, "healthy", return_value=(True, "")), \
                mock.patch.object(update_install.shutil, "copyfile", fail_on_new_bundle), \
                self.assertRaises(OSError):
            update_apply.install(self.new)
        self.assertEqual(read(os.path.join(self.plugin, "main.py")), '"old"')
