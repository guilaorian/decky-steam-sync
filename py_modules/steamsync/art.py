"""Fetch a cover as base64 for Steam (the frontend fits it to portrait)."""
import base64
import glob
import os

import decky

from .net import get


def _plugin(pattern):
    return bool(glob.glob(os.path.join(decky.DECKY_HOME, "plugins", pattern)))


def steamgriddb():
    return _plugin("*teamgrid*")


def tabmaster():
    return _plugin("*ab*aster*")


def _url(url):
    url = ("https:" if url.startswith("//") else "") + url.replace(" ", "%20")
    return url + ("&" if "?" in url else "?") + "h=900&w=600&resize=1" if "epicgames" in url else url


def fetch(url):
    if not url:
        return None
    try:
        b = get(_url(url))
    except (OSError, ValueError):
        return None
    return base64.b64encode(b).decode()
