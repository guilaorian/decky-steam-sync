import os
import tempfile
import unittest
from unittest import mock

import helpers  # noqa: F401
import decky
from steamsync import wine


class Umu(unittest.TestCase):
    def test_faugus_bundled(self):
        home = tempfile.mkdtemp()
        path = os.path.join(home, *wine.FAUGUS)
        os.makedirs(os.path.dirname(path))
        open(path, "w").close()
        with mock.patch.object(decky, "DECKY_USER_HOME", home), \
                mock.patch("shutil.which", return_value=None), \
                mock.patch("os.path.exists", side_effect=lambda p: p == path):
            self.assertEqual(wine.runner(), path)
