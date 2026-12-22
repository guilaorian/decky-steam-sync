import unittest
from unittest import mock

import helpers  # noqa: F401
from steamsync import managed

ROWS = {1: ("Far Cry 3", 'X start.exe "uplay://launch/46/0"'), 2: ("Kodi", ""),
        3: ("Bloons", "heroic://launch?appName=b"), 4: ("", "battlenet://WoW")}


class Managed(unittest.TestCase):
    def test_only_store_links(self):
        with mock.patch.object(managed, "shortcuts", return_value=ROWS):
            self.assertEqual([r[0] for r in managed.managed("/h", 1)], [1, 3])
