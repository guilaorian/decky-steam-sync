import { applyArt, Art, fullArt } from "./fullArt";
import { isApp } from "./launcher";

/** Fill only the images your own non-Steam games are missing (never replaces art you chose), once each. */
export async function otherArt(others: [number, string, string, string[]][], done: string[], sgdb: boolean) {
  const ok = new Set(done);
  for (const [id, name, target, missing] of others) {
    if (!missing.length || isApp(name, target) || ok.has(`other:${id}`)) continue;
    const a = await fullArt(name, sgdb);
    if (a === null) continue;
    await applyArt(id, Object.fromEntries(missing.map((k) => [k, a[k as keyof Art]])) as Art);
    ok.add(`other:${id}`);
  }
  return [...ok];
}
