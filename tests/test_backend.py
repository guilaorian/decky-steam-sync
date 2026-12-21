import json
import os
import sys
import tempfile
import types
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "py_modules"))
sys.modules["decky"] = types.SimpleNamespace(DECKY_HOME="/nope", DECKY_PLUGIN_SETTINGS_DIR="/nope")
from steamsync import controller, heroic_games, prefix_games, ubisoft  # noqa: E402


def put(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        json.dump(data, f)


class Backend(unittest.TestCase):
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

    def test_skips_extras_and_managed(self):
        h = tempfile.mkdtemp()
        rows = [{"app_name": "a", "title": "Game OST"}, {"app_name": "b", "title": "X Demo"},
                {"app_name": "c", "title": "Y", "isEAManaged": True}, {"app_name": "d", "title": "Hades"}]
        put(f"{h}/.config/heroic/store_cache/legendary_library.json", {"library": rows})
        self.assertEqual([g["title"] for g in heroic_games.games(h, {"Epic": True})], ["Hades"])

    def test_controller_seed_cache(self):
        h, d = tempfile.mkdtemp(), tempfile.mkdtemp()
        put(f"{h}/.cache/ssync/controller.json", {"A": "full", "B": "partial"})
        self.assertEqual(controller.refresh(d, h, ["A", "B"]), ["A"])
        self.assertEqual(controller.full(controller.load(d, "/nope")), ["A"])

    def test_ubisoft_missing_cache(self):
        self.assertEqual(ubisoft.games(tempfile.mkdtemp()), [])


if __name__ == "__main__":
    unittest.main()
