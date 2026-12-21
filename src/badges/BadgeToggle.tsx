import { PanelSectionRow, ToggleField } from "@decky/ui";
import { setBadges } from "./state";

export function BadgeToggle({ on, onChange }: { on: boolean; onChange: (on: boolean) => void }) {
  const flip = (v: boolean) => { setBadges({ show: v }); onChange(v); };
  return <PanelSectionRow><ToggleField label="Store badges on covers" checked={on} onChange={flip} /></PanelSectionRow>;
}
