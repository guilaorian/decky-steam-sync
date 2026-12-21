/** Compare game titles across stores: drop marks, brackets and edition words. */
const EDITION = /\b(director'?s cut|definitive edition|game of the year edition|goty edition|goty|complete edition|deluxe edition|enhanced edition|enhanced|remastered|special edition|ultimate edition|anniversary edition|standard edition|digital deluxe|edition)\b/g;

export const base = (s: string) => (s || "").toLowerCase().replace(/[™®©]/g, "").replace(/&/g, "and")
  .replace(/\(.*?\)/g, "").replace(EDITION, "").replace(/[^a-z0-9]/g, "");

/** Store entries that are not games: soundtracks, art books, demos, content packs. */
export const JUNK = /soundtrack|\bost\b|art ?book|content$|wallpaper|\bdemo\b|\(beta\)|bonus/i;
