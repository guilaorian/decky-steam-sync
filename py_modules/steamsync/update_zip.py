"""Download the release zip and unpack it, checking it holds a Steam Sync plugin."""
import os
import shutil
import zipfile

from .net import get

FOLDER = "Steam Sync"
NEEDED = ["plugin.json", "main.py", os.path.join("dist", "index.js")]


def download(url, path):
    with open(path, "wb") as f:
        f.write(get(url, timeout=120))


def unpack(zip_path, out):
    """Unpack into out and return the plugin folder inside it."""
    shutil.rmtree(out, ignore_errors=True)
    with zipfile.ZipFile(zip_path) as z:
        z.extractall(out)
    root = os.path.join(out, FOLDER)
    if not all(os.path.isfile(os.path.join(root, name)) for name in NEEDED):
        raise ValueError("zip is not a Steam Sync plugin")
    return root
