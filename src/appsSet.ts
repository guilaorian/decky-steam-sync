import { setMembers } from "./collections";
import { isApp } from "./launcher";

/** Keep an "Apps" collection of the launchers and apps among your own shortcuts (Faugus, EA app, Kodi...);
 *  anything else you put in it yourself stays. */
export async function syncApps(others: [number, string, string, string[]][]) {
  const want = others.filter(([, n, t]) => isApp(n, t)).map(([id]) => id);
  await setMembers("Apps", want, others.map(([id]) => id));
}
