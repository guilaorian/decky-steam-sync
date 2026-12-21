/** Fit any cover into Steam's 600x900 portrait: crop near-portrait art, else centre it on a blurred copy. */
const W = 600, H = 900;

function draw(x: CanvasRenderingContext2D, img: HTMLImageElement, fill: boolean) {
  const s = (fill ? Math.max : Math.min)(W / img.width, H / img.height);
  x.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s);
}

export async function cover(b64: string): Promise<string> {
  const img = new Image();
  img.src = "data:image/jpeg;base64," + b64;
  await img.decode();
  const c = document.createElement("canvas"), x = c.getContext("2d")!;
  c.width = W; c.height = H;
  const portrait = Math.abs(img.width / img.height - 2 / 3) < 0.12;
  if (!portrait) { x.filter = "blur(28px)"; draw(x, img, true); x.filter = "none"; }
  draw(x, img, portrait);
  return c.toDataURL("image/jpeg", 0.9).split(",")[1];
}
