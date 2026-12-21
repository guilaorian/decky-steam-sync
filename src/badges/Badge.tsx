import { ReactElement } from "react";
import { FaAmazon, FaGamepad, FaSteam } from "react-icons/fa";
import { SiEpicgames, SiGogdotcom } from "react-icons/si";
import { badges } from "./state";

const w = window as any;
const ICONS: Record<string, ReactElement> = { Steam: <FaSteam />, Epic: <SiEpicgames />, GOG: <SiGogdotcom />, Amazon: <FaAmazon /> };
const STYLE = { position: "absolute", left: 6, bottom: 6, zIndex: 5, display: "flex", gap: 4, padding: "3px 5px",
  borderRadius: 6, background: "rgba(0,0,0,.7)", color: "#fff", fontSize: 14, pointerEvents: "none" } as const;

function info(id: number): [string | undefined, boolean] {
  const a = w.appStore.GetAppOverviewByAppID(id);
  if (a?.app_type === 1) return ["Steam", a.xbox_controller_support === 2];
  const store = badges.stores.get(id);
  return [store, !!store && badges.pads.has(a?.display_name)];
}

/** Small corner mark: where the game comes from, plus a gamepad when controller support is full. */
export function Badge({ id }: { id: number }) {
  const [store, pad] = info(id);
  if (!store) return null;
  return <div style={STYLE}>{ICONS[store]}{pad && <FaGamepad />}</div>;
}
