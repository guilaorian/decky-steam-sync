"""The version on disk, which is newer than the running one between an install and a restart."""
import json
import os

import decky


def installed():
    try:
        with open(os.path.join(decky.DECKY_PLUGIN_DIR, "package.json")) as f:
            return json.load(f)["version"]
    except (OSError, ValueError, KeyError):
        return decky.DECKY_PLUGIN_VERSION
