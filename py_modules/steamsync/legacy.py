"""The old Legion scripts (heroic2steam & co): their skip list and their user units."""
import os
import subprocess

from .jsonfile import read

UNITS = ["heroic2steam.path", "heroic2steam.timer", "heroic-installed-sync.path", "heroic-installed-sync.timer"]


def skip(home):
    return read(os.path.join(home, ".cache/ssync/skip.json"), [])


def present(home):
    return os.path.exists(os.path.join(home, ".local/bin/heroic2steam.py"))


def disable(user):
    cmd = ["systemctl", "--user", "-M", f"{user}@", "disable", "--now", *UNITS]
    return subprocess.run(cmd, env={"PATH": "/usr/bin:/bin"}, capture_output=True).returncode == 0
