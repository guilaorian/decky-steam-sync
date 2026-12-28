import { syncsHere } from "./accounts";
import { setSettings } from "./api";
import { Settings } from "./types";

/** Keep why a sync failed, for the panel; a switched-off account refusing to sync is not a failure. */
export function recordFailure(cfg: Settings, why: string) {
  if (syncsHere(cfg)) setSettings({ last_error: why.slice(0, 500), last_error_at: Date.now() });
}
