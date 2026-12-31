"""Checks a release's main.py imports, in a separate Python, before it is installed."""
import os
import shutil
import subprocess

# Stub decky (only Decky's runtime has it), then import main the way Decky does.
SCRIPT = """
import logging, sys, types
stub = types.ModuleType("decky")
stub.__getattr__ = lambda name: ""
stub.logger = logging.getLogger("steamsync-check")
sys.modules["decky"] = stub
sys.path[:0] = [sys.argv[1], sys.argv[1] + "/py_modules"]
import main
"""


def healthy(plugin_dir):
    """(True, "") when main imports, else (False, the end of the error)."""
    # Not sys.executable: under Decky that is the frozen loader itself, which ignores -c.
    python = shutil.which("python3") or "/usr/bin/python3"
    env = {"PATH": os.environ.get("PATH", "")}
    r = subprocess.run([python, "-I", "-B", "-c", SCRIPT, plugin_dir], env=env, capture_output=True, timeout=60)
    return r.returncode == 0, r.stderr.decode(errors="replace")[-500:]
