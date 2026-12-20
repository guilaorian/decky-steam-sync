const w = window as any;

function collection(name: string) {
  const cs = w.collectionStore;
  return cs.userCollections.find((c: any) => c.displayName === name)
    ?? cs.NewUnsavedCollection(name, undefined, []);
}

const overview = (id: number) => w.appStore.GetAppOverviewByAppID(id);

/** Make `name` hold exactly the wanted ids among the ids we manage; never touch others. */
export async function setMembers(name: string, wanted: number[], managed: number[]) {
  const c = collection(name);
  const have = new Set<number>(c.allApps.map((a: any) => a.appid));
  const add = wanted.filter((i) => !have.has(i));
  const drop = managed.filter((i) => have.has(i) && !wanted.includes(i));
  if (add.length) c.AsDragDropCollection().AddApps(add.map(overview));
  if (drop.length) c.AsDragDropCollection().RemoveApps(drop.map(overview));
  await c.Save();
}
