import json
import os
import sys
import tempfile
import types
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "py_modules"))
sys.modules["decky"] = types.SimpleNamespace(DECKY_HOME="/nope", DECKY_PLUGIN_SETTINGS_DIR="/nope")
from steamsync import heroic_games, others, prefix_games, steampage, ubisoft  # noqa: E402


def put(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        json.dump(data, f)


class Backend(unittest.TestCase):
    def test_faugus_target(self):
        f = {"me": "C:/EA Games/ME/Launcher.exe"}
        self.assertEqual(others._target("/usr/bin/faugus-launcher", "--game me", f), f["me"])
        self.assertEqual(others._target("/bin/kodi", "", f), "/bin/kodi")

    def test_store_name_match(self):
        self.assertEqual(steampage.base("Death Stranding Director's Cut"), steampage.base("DEATH STRANDING™"))
        self.assertNotEqual(steampage.base("Doom"), steampage.base("Doom Eternal"))

    def test_heroic_native_and_installed(self):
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

    def test_prefix_games(self):
        cfg = {"prefix": "/p", "ea": [{"title": "E", "id": "1"}], "bnet": [], "ubisoft": []}
        g = prefix_games.games(cfg, {"EA": True})
        self.assertIn("origin2://game/launch?offerIds=1", g[0]["opts"])
        self.assertEqual(prefix_games.games({**cfg, "prefix": ""}, {"EA": True}), [])

    def test_ubisoft_missing_cache(self):
        self.assertEqual(ubisoft.games(tempfile.mkdtemp()), [])


if __name__ == "__main__":
    unittest.main()
