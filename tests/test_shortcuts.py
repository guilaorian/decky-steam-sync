import unittest

import helpers  # noqa: F401
from steamsync import faugus, titles


class Shortcuts(unittest.TestCase):
    def test_faugus_target(self):
        f = {"me": "C:/EA Games/ME/Launcher.exe"}
        self.assertEqual(faugus.target("/usr/bin/faugus-launcher", "--game me", f), f["me"])
        self.assertEqual(faugus.target("/bin/kodi", "", f), "/bin/kodi")
        self.assertEqual(faugus.target('"/usr/bin/faugus-launcher"', '"--game" "me"', f), f["me"])

    def test_store_name_match(self):
        self.assertEqual(titles.base("Death Stranding Director's Cut"), titles.base("DEATH STRANDING™"))
        self.assertNotEqual(titles.base("Doom"), titles.base("Doom Eternal"))

    def test_backend_loads(self):
        import importlib.util
        import os
        spec = importlib.util.spec_from_file_location("main", os.path.join(os.path.dirname(__file__), "..", "main.py"))
        m = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(m)
        self.assertTrue(all(hasattr(m.Plugin, n) for n in ("get_settings", "other_shortcuts", "steam_art")))
