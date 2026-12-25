"""Which Heroic games are really installed: the install folder must exist on disk."""
import os

from .jsonfile import read


def _present(pairs):
    """App names whose install folder exists; a failed install leaves its entry behind."""
    return {app for app, path in pairs if path and os.path.isdir(path)}


def installed(cfg, runner):
    if runner == "legendary":
        data = read(f"{cfg}/legendaryConfig/legendary/installed.json", {})
        return _present((app, g.get("install_path")) for app, g in data.items())
    if runner == "gog":
        data = read(f"{cfg}/gog_store/installed.json", {})
        return _present((g.get("appName"), g.get("install_path")) for g in data.get("installed", []))
    rows = read(f"{cfg}/nile_config/nile/installed.json", [])
    return _present((g.get("id"), g.get("path")) for g in rows)
