"""HTTPS GET with a CA bundle that exists on the device (Decky's Python may not find one)."""
import os
import ssl
import urllib.request

BUNDLES = ("/etc/ssl/certs/ca-certificates.crt", "/etc/pki/tls/certs/ca-bundle.crt", "/etc/ssl/cert.pem")


def _ctx():
    ca = next((f for f in BUNDLES if os.path.exists(f)), None)
    return ssl.create_default_context(cafile=ca) if ca else ssl.create_default_context()


def get(url, timeout=10, headers=None):
    req = urllib.request.Request(url, headers={"User-Agent": "decky-steam-sync", **(headers or {})})
    with urllib.request.urlopen(req, timeout=timeout, context=_ctx()) as r:
        if not r.geturl().startswith("https://"):
            raise OSError("redirected away from HTTPS")
        return r.read()
