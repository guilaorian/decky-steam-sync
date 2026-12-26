import { setMembers } from "./collections";
import { isMoonlightStream } from "./moonlight";
import { findUserCollection } from "./userCols";

/** Keep a "PC Stream" collection of your Moonlight game streams; anything else you put in it yourself stays.
 *  It is only made once there is a stream to put in it. */
export async function syncPcStream(others: [number, string, string, string[]][]) {
  const want = others.filter(([, , t]) => isMoonlightStream(t)).map(([id]) => id);
  if (!want.length && !findUserCollection("PC Stream")) return;
  await setMembers("PC Stream", want, others.map(([id]) => id));
}
