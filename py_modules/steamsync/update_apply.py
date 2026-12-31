"""Stages a downloaded release and installs it if it imports, rolling back when the copy fails."""
import os

import decky

from . import update_health, update_install, update_release, update_zip

STAGE = os.path.join(decky.DECKY_PLUGIN_SETTINGS_DIR, "update-stage")
BACKUP = os.path.join(decky.DECKY_PLUGIN_SETTINGS_DIR, "update-backup")


def fetch(url):
    os.makedirs(STAGE, exist_ok=True)
    zip_path = os.path.join(STAGE, update_release.ZIP)
    update_zip.download(url, zip_path)
    return update_zip.unpack(zip_path, os.path.join(STAGE, "unpacked"))


def install(staged):
    """Copy staged over the plugin folder. Raises, with nothing touched, when it does not import."""
    ok, err = update_health.healthy(staged)
    if not ok:
        why = (err.strip().splitlines() or ["no error output"])[-1]
        raise RuntimeError(f"the new version does not import: {why}")
    update_install.backup(decky.DECKY_PLUGIN_DIR, BACKUP)
    try:
        update_install.copy_over(staged, decky.DECKY_PLUGIN_DIR)
    except OSError:
        update_install.copy_over(BACKUP, decky.DECKY_PLUGIN_DIR)
        raise
