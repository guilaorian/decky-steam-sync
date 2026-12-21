"""Start Heroic with a local devtools port and open the install dialog for one game."""
import os
import socket
import subprocess
import time

from .devtools import evaluate

FLATPAK = ["flatpak", "run", "com.heroicgameslauncher.hgl"]


def _free_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def install(flatpak, runner, app):
    port = _free_port()
    heroic = subprocess.Popen((FLATPAK if flatpak else ["/usr/bin/heroic"]) + ["--no-sandbox", f"--remote-debugging-port={port}"])
    js = open(os.path.join(os.path.dirname(__file__), "drive.js")).read().replace("__APP__", app).replace("__RUNNER__", runner)
    for _ in range(40):  # Heroic takes a few seconds to load its library
        time.sleep(1.5)
        try:
            if evaluate(port, js) in ("ok", "no install button"):
                break
        except (OSError, ValueError, StopIteration):
            pass
    heroic.wait()  # Steam shows the game as running until Heroic closes
