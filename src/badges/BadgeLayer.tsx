import { findSP } from "@decky/ui";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Badge } from "./Badge";
import { Capsule, capsules } from "./capsules";
import { badgeEvents, badges } from "./state";

function useCapsules() {
  const [list, setList] = useState<Capsule[]>([]);
  useEffect(() => {
    const doc = findSP().document;
    let t = 0;
    const scan = () => { clearTimeout(t); t = window.setTimeout(() => setList(badges.show ? capsules(doc) : []), 150); };
    const obs = new MutationObserver(scan);
    obs.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
    badgeEvents.addEventListener("change", scan);
    scan();
    return () => { obs.disconnect(); badgeEvents.removeEventListener("change", scan); clearTimeout(t); };
  }, []);
  return list;
}

/** Draws a Badge into every library cover; mounted once as a Decky global component. */
export function BadgeLayer() {
  return <>{useCapsules().map((c, i) => createPortal(<Badge id={c.id} />, c.el, `${i}`))}</>;
}
