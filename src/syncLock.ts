/** One sync at a time, even across plugin reloads (old instances keep running). */
const w = window as unknown as { __ssSync?: Promise<unknown> };

export function once<T>(run: () => Promise<T>): Promise<T> {
  if (w.__ssSync) return w.__ssSync as Promise<T>;
  const p = run().finally(() => { w.__ssSync = undefined; });
  w.__ssSync = p;
  return p;
}
