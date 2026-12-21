"""Minimal websocket text frames (client side), enough to talk to a Chromium devtools port."""
import os
import struct


def send(s, text):
    data, mask = text.encode(), os.urandom(4)
    n = len(data)
    size = bytes([0x80 | n]) if n < 126 else bytes([0x80 | 126]) + struct.pack(">H", n) if n < 65536 \
        else bytes([0x80 | 127]) + struct.pack(">Q", n)
    s.sendall(bytes([0x81]) + size + mask + bytes(b ^ mask[i % 4] for i, b in enumerate(data)))


def _read(s, n):
    b = b""
    while len(b) < n:
        b += s.recv(n - len(b))
    return b


def recv(s):
    out = b""
    while True:
        b0, b1 = _read(s, 2)
        n = b1 & 0x7F
        n = struct.unpack(">H", _read(s, 2))[0] if n == 126 else struct.unpack(">Q", _read(s, 8))[0] if n == 127 else n
        out += _read(s, n)
        if b0 & 0x80:
            return out.decode()
