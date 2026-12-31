import { setBusy } from "./api";

/** One sync at a time, even across plugin reloads (old instances keep running). The backend updater waits while one runs. */
const w = window as unknown as { __ssSync?: Promise<unknown> };

export function once<T>(run: () => Promise<T>): Promise<T> {
  if (w.__ssSync) return w.__ssSync as Promise<T>;
  const p = setBusy(true).catch(() => {}).then(run).finally(() => { w.__ssSync = undefined; setBusy(false).catch(() => {}); });
  w.__ssSync = p;
  return p;
}
