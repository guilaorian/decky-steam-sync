"""Shortcut command that opens a store URL inside a Wine prefix."""
import os
import shutil

import decky

FAUGUS = (".local", "share", "faugus-launcher", "umu-run")


def runner():
    """System umu-run, else the copy Faugus bundles."""
    bundled = os.path.join(decky.DECKY_USER_HOME, *FAUGUS)
    found = shutil.which("umu-run") or "/usr/bin/umu-run"
    return found if os.path.exists(found) or not os.path.exists(bundled) else bundled


def launch(prefix, url):
    env = f'WINEPREFIX="{prefix}" GAMEID=umu-0 PROTONPATH=GE-Proton'
    return runner(), f'{env} %command% start.exe "{url}"'


def has_umu():
    return os.path.exists(runner())
