import tempfile
import unittest

from helpers import put
from steamsync import heroic_games


class Heroic(unittest.TestCase):
    def test_native_and_installed(self):
        h = tempfile.mkdtemp()
        put(f"{h}/.config/heroic/store_cache/legendary_library.json",
            {"library": [{"app_name": "a1", "title": "A"}, {"app_name": "a2", "title": "B"}]})
        put(f"{h}/.config/heroic/legendaryConfig/legendary/installed.json", {"a2": {}})
        g = heroic_games.games(h, {"Epic": True})
        self.assertEqual([x["installed"] for x in g], [False, True])
        self.assertIn("runner=legendary", g[0]["opts"])
        self.assertEqual(g[0]["exe"], "/usr/bin/heroic")

    def test_flatpak_and_toggle(self):
        h = tempfile.mkdtemp()
        put(f"{h}/.var/app/com.heroicgameslauncher.hgl/config/heroic/store_cache/nile_library.json",
            [{"app_name": "n1", "title": "N"}])
        self.assertEqual(heroic_games.games(h, {"Amazon": False}), [])
        self.assertEqual(heroic_games.games(h, {"Amazon": True})[0]["exe"], "/usr/bin/flatpak")
