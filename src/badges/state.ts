/** What the badge overlay needs, shared by the panel, sync and the overlay itself. */
export const badges = {
  show: true,
  stores: new Map<number, string>(), // Heroic shortcut id -> "Epic" | "GOG" | "Amazon"
  pads: new Set<string>(), // Heroic titles with full controller support
};
export const badgeEvents = new EventTarget();

export function setBadges(p: Partial<typeof badges>) {
  Object.assign(badges, p);
  badgeEvents.dispatchEvent(new Event("change"));
}
