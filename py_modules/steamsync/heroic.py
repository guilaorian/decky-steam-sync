"""Heroic (native or Flatpak): config dir, installed games, launch command."""
import os

from .jsonfile import read

FLATPAK = "com.heroicgameslauncher.hgl"
RUNNERS = [("Epic", "legendary", "legendary_library.json", "library"),
           ("GOG", "gog", "gog_library.json", "games"),
           ("Amazon", "nile", "nile_library.json", "library")]


def config_dir(home):
    for p in (".config/heroic", f".var/app/{FLATPAK}/config/heroic"):
        if os.path.isdir(os.path.join(home, p)):
            return os.path.join(home, p), p.startswith(".var")
    return None, False


def installed(cfg, runner):
    if runner == "legendary":
        return set(read(f"{cfg}/legendaryConfig/legendary/installed.json", {}))
    if runner == "gog":
        data = read(f"{cfg}/gog_store/installed.json", {})
        return {g.get("appName") for g in data.get("installed", [])}
    return {g.get("id") for g in read(f"{cfg}/nile_config/nile/installed.json", [])}


def launch(flatpak, runner, app):
    url = f"heroic://launch?appName={app}&runner={runner}"
    if flatpak:
        return "/usr/bin/flatpak", f'run {FLATPAK} --no-gui --no-sandbox "{url}"'
    return "/usr/bin/heroic", f'--no-gui --no-sandbox "{url}"'
