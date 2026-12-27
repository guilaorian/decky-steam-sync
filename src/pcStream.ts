import { setMembers } from "./collections";
import { isMoonlightStream } from "./moonlight";

/** Keep a "PC Stream" collection of your Moonlight game streams; anything else you put in it yourself stays. */
export async function syncPcStream(others: [number, string, string, string[]][]) {
  const want = others.filter(([, , t]) => isMoonlightStream(t)).map(([id]) => id);
  await setMembers("PC Stream", want, others.map(([id]) => id));
}
