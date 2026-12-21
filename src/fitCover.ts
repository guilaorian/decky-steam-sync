const W = 600, H = 900;

const load = (src: string) => new Promise<HTMLImageElement>((ok, bad) => {
  const i = new Image();
  i.onload = () => ok(i);
  i.onerror = bad;
  i.src = src;
});

function draw(x: CanvasRenderingContext2D, img: HTMLImageElement, scale: number, filter: string) {
  const w = img.width * scale, h = img.height * scale;
  x.filter = filter;
  x.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
}

/** 600x900 jpg cover: near-2:3 art is cropped to fill; other art fits over a blurred copy. Never stretched. */
export async function fitCover(b64: string) {
  const img = await load(`data:image/jpeg;base64,${b64}`);
  const c = document.createElement("canvas");
  Object.assign(c, { width: W, height: H });
  const x = c.getContext("2d")!;
  draw(x, img, Math.max(W / img.width, H / img.height), "blur(28px)");
  if (Math.abs(img.width / img.height - W / H) > 0.12) draw(x, img, Math.min(W / img.width, H / img.height), "none");
  else draw(x, img, Math.max(W / img.width, H / img.height), "none");
  return c.toDataURL("image/jpeg", 0.88).split(",")[1];
}
