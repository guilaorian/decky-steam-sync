"""Per Steam account settings: each account keeps its own shortcut ids, art progress, store switches and sync state.
The first account to sync keeps the plugin's older, shared lists."""
BLANK = {"created": {}, "arted": [], "last_sync": 0, "synced_version": "", "counts": {}, "last_error": "", "last_error_at": 0}
PER = ("enabled", *BLANK)


def _is_first(cfg, account):
    """Whether the shared lists are this account's; with every account switched off, only if none has its own lists yet."""
    accounts = cfg.get("accounts")
    return accounts[0] == account if accounts else accounts is None or not cfg.get("per_account")


def _base(cfg, account):
    """What an account starts from: the shared lists for the first one, blank ones for the rest."""
    if _is_first(cfg, account):
        return {k: cfg[k] for k in PER if k in cfg}
    return {**BLANK, "enabled": cfg.get("enabled")}


def view(cfg, account):
    """The settings as one Steam account sees them."""
    if account is None:
        return cfg
    return {**cfg, **_base(cfg, account), **cfg.get("per_account", {}).get(str(account), {})}


def write(cfg, patch, account):
    """cfg with patch applied; for an account, its own lists go under per_account."""
    if account is None:
        return {**cfg, **patch}
    seen = view(cfg, account)
    own = {k: seen[k] for k in PER if k in seen}
    own.update({k: v for k, v in patch.items() if k in PER})
    per = {**cfg.get("per_account", {}), str(account): own}
    return {**cfg, **{k: v for k, v in patch.items() if k not in PER}, "per_account": per}
