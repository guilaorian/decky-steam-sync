import os
import unittest

import helpers  # noqa: F401
from steamsync import heroic_drive, heroic_open  # noqa: F401


class Open(unittest.TestCase):
    def test_drive_script_has_placeholders(self):
        js = open(os.path.join(os.path.dirname(heroic_drive.__file__), "drive.js")).read()
        self.assertIn("__APP__", js)
        self.assertIn("__RUNNER__", js)

    def test_shell_entry_runs_module(self):
        sh = open(os.path.join(os.path.dirname(heroic_drive.__file__), "heroic-open.sh")).read()
        self.assertIn("steamsync.heroic_open", sh)
