"""A new release and an installed plugin in a temp folder, for the install tests."""
import os
import tempfile
import unittest

from helpers import put


def read(path):
    with open(path) as f:
        return f.read()


class Dirs(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.new, self.plugin = os.path.join(self.tmp, "new"), os.path.join(self.tmp, "plugin")
        for root, text in [(self.new, "new"), (self.plugin, "old")]:
            for name in ["main.py", "plugin.json", "dist/index.js"]:
                put(os.path.join(root, name), text)
