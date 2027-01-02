import unittest

import helpers  # noqa: F401
from steamsync import peruser

BASE = {"accounts": [1], "created": {"Epic:a": 10}, "arted": ["x"], "badges": True}


class PerUser(unittest.TestCase):
    def test_first_account_keeps_shared_lists(self):
        self.assertEqual(peruser.view(BASE, 1)["created"], {"Epic:a": 10})

    def test_other_account_starts_empty(self):
        v = peruser.view(BASE, 2)
        self.assertEqual((v["created"], v["arted"]), ({}, []))

    def test_other_account_starts_empty_after_first_is_switched_off(self):
        cfg = peruser.write(BASE, {"accounts": []}, 1)
        self.assertEqual(peruser.view(cfg, 2)["created"], {})
        self.assertEqual(peruser.view(cfg, 1)["created"], {"Epic:a": 10})

    def test_very_first_account_gets_shared_lists(self):
        self.assertEqual(peruser.view({"created": {"Epic:a": 10}}, 1)["created"], {"Epic:a": 10})

    def test_shared_lists_stay_until_an_account_is_chosen(self):
        cfg = peruser.write({"created": {"Epic:a": 10}}, {"last_error": "x"}, 2)
        self.assertEqual(peruser.view(cfg, 1)["created"], {"Epic:a": 10})

    def test_write_keeps_accounts_apart(self):
        cfg = peruser.write(BASE, {"created": {"Epic:b": 20}, "badges": False}, 2)
        self.assertEqual(peruser.view(cfg, 2)["created"], {"Epic:b": 20})
        self.assertEqual(peruser.view(cfg, 1)["created"], {"Epic:a": 10})
        self.assertFalse(cfg["badges"])

    def test_store_switches_per_account(self):
        cfg = peruser.write({**BASE, "enabled": {"EA": True}}, {"enabled": {"EA": False}}, 2)
        self.assertEqual((peruser.view(cfg, 1)["enabled"], peruser.view(cfg, 2)["enabled"]), ({"EA": True}, {"EA": False}))

    def test_sync_state_per_account(self):
        cfg = peruser.write({**BASE, "last_sync": 5, "synced_version": "1"}, {"last_sync": 9}, 2)
        self.assertEqual((peruser.view(cfg, 1)["last_sync"], peruser.view(cfg, 2)["last_sync"]), (5, 9))
        self.assertEqual(peruser.view(cfg, 2)["synced_version"], "")

    def test_no_account_is_plain_merge(self):
        self.assertEqual(peruser.write(BASE, {"badges": False}, None)["badges"], False)


if __name__ == "__main__":
    unittest.main()
