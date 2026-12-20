"""Read a JSON file, or give back a default when it is missing or broken."""
import json


def read(path, default):
    try:
        with open(path) as f:
            return json.load(f)
    except (OSError, ValueError):
        return default
