"""Asks systemd to restart Decky's loader so the new version loads."""
import os
import subprocess


def restart():
    """False when systemd refuses (we are not root): the update then loads at the next reboot."""
    cmd = ["systemctl", "restart", "--no-block", "plugin_loader"]
    # A bare env: Decky's LD_LIBRARY_PATH breaks system programs.
    return subprocess.run(cmd, env={"PATH": os.environ.get("PATH", "")}, timeout=30).returncode == 0
