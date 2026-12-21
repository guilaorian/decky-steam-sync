"""Which helper Decky plugins (SteamGridDB, TabMaster) are installed."""
import glob
import os

import decky


def _plugin(pattern):
    return bool(glob.glob(os.path.join(decky.DECKY_HOME, "plugins", pattern)))


def steamgriddb():
    return _plugin("*teamgrid*")


def tabmaster():
    return _plugin("*ab*aster*")
