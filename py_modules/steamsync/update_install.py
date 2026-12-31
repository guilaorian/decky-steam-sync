"""Writes a new release over the plugin folder, keeping a backup to roll back to.

Without the root flag, plugin.json and the folder belong to root: overwrite in place, skip plugin.json.
"""
import os
import shutil


def copy_over(src_dir, dst_dir):
    for root, _, files in os.walk(src_dir):
        out = os.path.normpath(os.path.join(dst_dir, os.path.relpath(root, src_dir)))
        os.makedirs(out, exist_ok=True)
        for name in set(files) - {"plugin.json"}:
            shutil.copyfile(os.path.join(root, name), os.path.join(out, name))


def backup(plugin_dir, backup_dir):
    shutil.rmtree(backup_dir, ignore_errors=True)
    shutil.copytree(plugin_dir, backup_dir, ignore=shutil.ignore_patterns("__pycache__"))
