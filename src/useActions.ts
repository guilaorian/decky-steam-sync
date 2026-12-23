import { useState } from "react";
import { setSettings } from "./api";
import { refreshBadges } from "./badgeData";
import { previewSync } from "./preview";
import { syncNow } from "./sync";
import { once } from "./syncLock";
import { Settings } from "./types";

const msg = (e: any) => String(e.message ?? e);

/** The panel's Sync now and Dry run buttons, with a status line. */
export function useActions(cfg: Settings | undefined, setCfg: (c: Settings) => void) {
  const [status, setStatus] = useState("");
  const run = () => once(() => syncNow((d, t) => setStatus(`${d}/${t}`)))
    .then((c) => { setCfg({ ...cfg!, ...c }); setStatus("Done"); refreshBadges(); })
    .catch((e) => { setStatus(`Sync failed: ${msg(e)}`); setSettings({ last_error: msg(e).slice(0, 500), last_error_at: Date.now() }); });
  const dry = () => previewSync()
    .then((r) => setStatus(`Dry run: add ${r.create.join(", ") || "nothing"}; remove ${r.remove.join(", ") || "nothing"}`))
    .catch((e) => setStatus(msg(e)));
  return { status, run, dry };
}
