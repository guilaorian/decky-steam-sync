"""Shortcut command that opens a store URL inside a Wine prefix."""
import os
import shutil


def runner():
    return shutil.which("umu-run") or "/usr/bin/umu-run"


def launch(prefix, url):
    env = f'WINEPREFIX="{prefix}" GAMEID=umu-0 PROTONPATH=GE-Proton'
    return runner(), f'{env} %command% start.exe "{url}"'


def has_umu():
    return os.path.exists(runner())
