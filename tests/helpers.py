"""Shared test setup: import path, a fake decky module, and a JSON writer."""
import json
import logging
import os
import sys
import types

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "py_modules"))
sys.modules["decky"] = types.SimpleNamespace(DECKY_HOME="/nope", DECKY_PLUGIN_SETTINGS_DIR="/nope",
                                             DECKY_USER_HOME="/nope", DECKY_PLUGIN_VERSION="0",
                                             DECKY_PLUGIN_DIR="/plugin", logger=logging.getLogger("test"))


def put(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        json.dump(data, f)
