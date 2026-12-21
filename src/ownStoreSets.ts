import { setMembers } from "./collections";
import { storeOf } from "./launcher";

const NAMES: Record<string, string> = { ea: "EA", battlenet: "Battle.net", ubisoft: "Ubisoft" };

/** Put your own EA, Battle.net and Ubisoft shortcuts (launchers and games, e.g. from Faugus) in that store's collection. */
export async function syncOwnStores(others: [number, string, string, string[]][]) {
  const ids = others.map(([id]) => id);
  for (const [kind, name] of Object.entries(NAMES)) {
    await setMembers(name, others.filter(([, , t]) => storeOf(t) === kind).map(([id]) => id), ids);
  }
}
