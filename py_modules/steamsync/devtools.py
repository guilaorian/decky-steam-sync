"""Run JavaScript in an Electron app's window through its local devtools port."""
import json
import socket
import urllib.request

from .wsframe import recv, send


def _connect(url):
    host, path = url[5:].split("/", 1)
    s = socket.create_connection(tuple([host.split(":")[0], int(host.split(":")[1])]), timeout=30)
    s.sendall((f"GET /{path} HTTP/1.1\r\nHost: {host}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n"
               "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\nSec-WebSocket-Version: 13\r\n\r\n").encode())
    buf = b""
    while b"\r\n\r\n" not in buf:
        buf += s.recv(1)
    return s


def evaluate(port, js):
    """The value of `js` (awaited) in the app's first page."""
    pages = json.load(urllib.request.urlopen(f"http://127.0.0.1:{port}/json", timeout=5))
    s = _connect(next(p["webSocketDebuggerUrl"] for p in pages if p["type"] == "page"))
    send(s, json.dumps({"id": 1, "method": "Runtime.evaluate",
                        "params": {"expression": js, "awaitPromise": True, "returnByValue": True}}))
    while (m := json.loads(recv(s))).get("id") != 1:
        pass
    return m.get("result", {}).get("result", {}).get("value")
