"""Read Steam's binary shortcuts.vdf."""
import struct


def _obj(d, i):
    out = {}
    while d[i] != 8:
        t, j = d[i], d.index(b"\0", i + 1)
        k, i = d[i + 1:j].decode(errors="replace"), j + 1
        if t == 0:
            out[k], i = _obj(d, i)
        elif t == 1:
            j = d.index(b"\0", i)
            out[k], i = d[i:j].decode(errors="replace"), j + 1
        else:
            out[k], i = struct.unpack("<I", d[i:i + 4])[0], i + 4
    return out, i + 1


def rows(path):
    """Every shortcut as a dict of its fields; [] when the file is missing or unreadable."""
    try:
        root, _ = _obj(open(path, "rb").read(), 0)
    except (OSError, ValueError, IndexError):
        return []
    return list(next(iter(root.values()), {}).values())


def shortcuts(path):
    return {r.get("appid"): (r.get("AppName") or r.get("appname"), r.get("LaunchOptions", "")) for r in rows(path)}
