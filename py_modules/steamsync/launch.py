"""The command that starts a Heroic game (native or Flatpak Heroic)."""
from .heroic import FLATPAK


def launch(flatpak, runner, app):
    url = f"heroic://launch?appName={app}&runner={runner}"
    if flatpak:
        return "/usr/bin/flatpak", f'run {FLATPAK} --no-gui --no-sandbox "{url}"'
    return "/usr/bin/heroic", f'--no-gui --no-sandbox "{url}"'
