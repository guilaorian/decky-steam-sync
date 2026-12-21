const EDITION = /\b(director'?s cut|definitive edition|game of the year edition|goty edition|goty|complete edition|deluxe edition|enhanced edition|enhanced|remastered|special edition|ultimate edition|anniversary edition|standard edition|digital deluxe|edition)\b/g;

/** Title reduced to letters and digits, without edition words or "(...)", for matching. */
export const base = (t: string) =>
  t.toLowerCase().replace(/&/g, "and").replace(/\(.*?\)/g, "").replace(/[™®©]/g, "")
    .replace(EDITION, "").replace(/[^a-z0-9]/g, "");
