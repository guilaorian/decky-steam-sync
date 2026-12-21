"""Fetch a cover as base64 for Steam, unless decky-steamgriddb is installed."""
import base64
import glob
import os
import urllib.request

import decky


def steamgriddb():
    return bool(glob.glob(os.path.join(decky.DECKY_HOME, "plugins", "*teamgrid*")))


def fetch(url, force=False):
    if not url or (steamgriddb() and not force):
        return None
    url = ("https:" if url.startswith("//") else "") + url
    if "epicgames" in url:
        url += "?h=900&w=600&resize=1"
    try:
        with urllib.request.urlopen(url, timeout=10) as r:
            return base64.b64encode(r.read()).decode()
    except (OSError, ValueError):
        return None
