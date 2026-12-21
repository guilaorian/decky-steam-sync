import os
import tempfile
import unittest

import helpers  # noqa: F401
from steamsync import prefix_games, ubisoft


class Wine(unittest.TestCase):
    def test_prefix_games(self):
        cfg = {"prefix": "/p", "ea": [{"title": "E", "id": "1"}], "bnet": [], "ubisoft": []}
        g = prefix_games.games(cfg, {"EA": True})
        self.assertIn("origin2://game/launch?offerIds=1", g[0]["opts"])
        self.assertEqual(prefix_games.games({**cfg, "prefix": ""}, {"EA": True}), [])

    def test_store_own_prefix(self):
        p = tempfile.mkdtemp()
        os.makedirs(f"{p}/drive_c/Program Files (x86)/Battle.net/Battle.net.exe")
        cfg = {"prefix": "", "ea": [], "bnet": [{"title": "D4", "id": "Fen"}], "ubisoft": []}
        self.assertIn(p, prefix_games.games(cfg, {"Battle.net": True}, [p])[0]["opts"])

    def test_ubisoft_missing_cache(self):
        self.assertEqual(ubisoft.games(tempfile.mkdtemp()), [])
