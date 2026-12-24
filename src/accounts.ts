import { setSettings } from "./api";
import { accountId } from "./steam";
import { Settings } from "./types";

/** Does Steam Sync sync this Steam account? Until any account is chosen, the first one to sync claims it,
 *  so a shared device doesn't copy one person's launcher games into everyone's library. */
export const syncsHere = (cfg: Settings) => !cfg.accounts || cfg.accounts.includes(accountId());

/** The accounts list after a sync on this account (claims it if none are chosen yet). */
export const claimed = (cfg: Settings) => cfg.accounts ?? [accountId()];

/** Turn syncing on or off for the logged-in account. */
export function setHere(cfg: Settings, on: boolean) {
  const id = accountId(), rest = (cfg.accounts ?? []).filter((a) => a !== id);
  return setSettings({ accounts: on ? [...rest, id] : rest });
}
