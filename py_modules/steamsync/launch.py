"""The command that starts a Heroic game, through heroic-open.sh (native or Flatpak Heroic)."""
import os

import decky

SCRIPT = os.path.join(decky.DECKY_PLUGIN_DIR, "py_modules", "steamsync", "heroic-open.sh")


def launch(flatpak, runner, app, base=None):
    url = f"heroic://launch?appName={app}&runner={runner}"
    extra = f' "{base}"' if base else ""
    return "/bin/sh", f'"{SCRIPT}" {"flatpak" if flatpak else "native"} "{url}"{extra}'
