import { findUserCollection } from "./userCols";
import { setMembers } from "./collections";
import { sharedIds } from "./shared";

/** Keep a "Family Shared" collection equal to the games lent to you through Steam Family. */
export async function syncFamily() {
  const want = [...sharedIds()];
  const c = findUserCollection("Family Shared");
  const had: number[] = c ? c.allApps.map((a: any) => a.appid) : [];
  await setMembers("Family Shared", want, had);
}
