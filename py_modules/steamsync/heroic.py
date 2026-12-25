"""Heroic (native or Flatpak): config dir and installed games."""
import os

FLATPAK = "com.heroicgameslauncher.hgl"
RUNNERS = [("Epic", "legendary", "legendary_library.json", "library"),
           ("GOG", "gog", "gog_library.json", "games"),
           ("Amazon", "nile", "nile_library.json", "library")]


def config_dir(home, base=None):
    """Heroic's config dir; base is an XDG_CONFIG_HOME for a second, separate Heroic."""
    if base:
        p = os.path.join(base, "heroic")
        return (p, False) if os.path.isdir(p) else (None, False)
    for p in (".config/heroic", f".var/app/{FLATPAK}/config/heroic"):
        if os.path.isdir(os.path.join(home, p)):
            return os.path.join(home, p), p.startswith(".var")
    return None, False
