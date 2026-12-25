"""A Heroic game counts as installed only when its install folder exists on disk."""
import tempfile
import unittest

from helpers import put
from steamsync.heroic_installed import installed


class Installed(unittest.TestCase):
    def test_missing_folder_is_not_installed(self):
        h, gone = tempfile.mkdtemp(), "/nope/gone"
        put(f"{h}/legendaryConfig/legendary/installed.json", {"l1": {"install_path": h}, "l2": {"install_path": gone}})
        put(f"{h}/gog_store/installed.json", {"installed": [{"appName": "g1", "install_path": h}, {"appName": "g2", "install_path": gone}]})
        put(f"{h}/nile_config/nile/installed.json", [{"id": "n1", "path": h}, {"id": "n2", "path": gone}])
        for runner, app in (("legendary", "l1"), ("gog", "g1"), ("nile", "n1")):
            self.assertEqual(installed(h, runner), {app})
