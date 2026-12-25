"""Entry point for Heroic shortcuts: play an installed game, or open Heroic's installer for one that isn't."""
import os
import subprocess
import sys
import urllib.parse

from .heroic import config_dir
from .heroic_installed import installed
from .heroic_drive import FLATPAK, install


def _running():
    return subprocess.run(["pgrep", "-if", "heroic/heroic"], capture_output=True).returncode == 0


def main(mode, url, base=None):
    q = urllib.parse.parse_qs(urllib.parse.urlparse(url).query)
    app, runner = q["appName"][0], q["runner"][0]
    if base:  # a second Heroic with its own sign-ins
        os.environ["XDG_CONFIG_HOME"] = base
    cfg, _ = config_dir(os.path.expanduser("~"), base)
    if (cfg and app in installed(cfg, runner)) or _running():
        heroic = FLATPAK if mode == "flatpak" else ["/usr/bin/heroic"]
        os.execvp(heroic[0], heroic + ["--no-gui", "--no-sandbox", url])
    install(mode == "flatpak", runner, app)


if __name__ == "__main__":
    main(*sys.argv[1:4])
