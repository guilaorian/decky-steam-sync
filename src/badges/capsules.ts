const PORTRAIT = /\/assets\/(\d+)\/(?:[^/]+\/)?library_(?:capsule|600x900)|\/customimages\/(\d+)p\./;

export type Capsule = { el: HTMLElement; id: number };

/** Library grid covers on the page, each with its app id (read from the cover's URL). */
export function capsules(doc: Document): Capsule[] {
  const out: Capsule[] = [];
  doc.querySelectorAll("img").forEach((img) => {
    const m = PORTRAIT.exec(img.src);
    if (m && img.parentElement) out.push({ el: img.parentElement, id: Number(m[1] ?? m[2]) });
  });
  return out;
}
