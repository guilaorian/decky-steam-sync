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

    def test_ubisoft_missing_cache(self):
        self.assertEqual(ubisoft.games(tempfile.mkdtemp()), [])
