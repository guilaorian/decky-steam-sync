import { findUserCollection } from "./userCols";

const w = window as any;

function collection(name: string) {
  return findUserCollection(name) ?? w.collectionStore.NewUnsavedCollection(name, undefined, []);
}

/** Overviews for ids Steam knows; brand-new shortcuts may not be registered yet (null breaks AddApps). */
const overviews = (ids: number[]) => ids.map((i) => w.appStore.GetAppOverviewByAppID(i)).filter(Boolean);

/** Make `name` hold exactly the wanted ids among the ids we manage; never touch others.
 *  A collection is only made once there is something to put in it. */
export async function setMembers(name: string, wanted: number[], managed: number[]) {
  if (!overviews(wanted).length && !findUserCollection(name)) return;
  const c = collection(name);
  const have = new Set<number>(c.allApps.map((a: any) => a.appid));
  const add = wanted.filter((i) => !have.has(i));
  const drop = managed.filter((i) => have.has(i) && !wanted.includes(i));
  const [adds, drops] = [overviews(add), overviews(drop)];
  if (adds.length) c.AsDragDropCollection().AddApps(adds);
  if (drops.length) c.AsDragDropCollection().RemoveApps(drops);
  await c.Save();
}
