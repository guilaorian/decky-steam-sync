import type { Settings } from "./types";

const when = (t?: number) => (t ? new Date(t).toLocaleString() : "unknown time");

/** The panel's line under the buttons. A switched-off account shows no old failure. */
export function statusLine(cfg: Settings, status: string, on: boolean): string {
  if (status && status !== "Done") return status;
  if (on && cfg.last_error) return `Last sync failed (${when(cfg.last_error_at)}): ${cfg.last_error.split("\n")[0]}`;
  return `Last sync: ${cfg.last_sync ? when(cfg.last_sync) : "never"}`;
}
