"""Per Steam account settings: each account keeps its own shortcut ids, art progress and store switches.
The first account to sync keeps the plugin's older, shared lists."""
PER = ("created", "arted", "enabled")


def view(cfg, account):
    """The settings as one Steam account sees them."""
    if account is None:
        return cfg
    own = cfg.get("per_account", {}).get(str(account))
    if own is None:
        first = (cfg.get("accounts") or [account])[0]
        own = {k: cfg.get(k) for k in PER} if first == account else {"created": {}, "arted": [], "enabled": cfg.get("enabled")}
    return {**cfg, **own}


def write(cfg, patch, account):
    """cfg with patch applied; for an account, its own lists go under per_account."""
    if account is None:
        return {**cfg, **patch}
    own = {k: view(cfg, account).get(k) for k in PER}
    own.update({k: v for k, v in patch.items() if k in PER})
    per = {**cfg.get("per_account", {}), str(account): own}
    return {**cfg, **{k: v for k, v in patch.items() if k not in PER}, "per_account": per}
