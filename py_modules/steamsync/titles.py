"""Compare game titles across stores (same rules as src/match.ts)."""
import re

EDITION = re.compile(r"\b(director'?s cut|definitive edition|game of the year edition|goty edition|goty|"
                     r"complete edition|deluxe edition|enhanced edition|enhanced|remastered|special edition|"
                     r"ultimate edition|anniversary edition|standard edition|digital deluxe|edition)\b")


def base(title):
    """Drop marks, brackets and edition words: 'DEATH STRANDING™' matches 'Death Stranding Director's Cut'."""
    t = (title or "").lower().replace("&", "and")
    t = EDITION.sub("", re.sub(r"\(.*?\)", "", re.sub("[™®©]", "", t)))
    return re.sub("[^a-z0-9]", "", t)
