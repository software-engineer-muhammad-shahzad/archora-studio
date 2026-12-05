// Builds transparent, theme-able logo assets from public/brand/logo-original.jpg
// - tfa-mask.png / tfa-wordmark-mask.png: white shapes with alpha (used as CSS masks, colour follows currentColor)
// - src/app/icon.png: navy mark on a light tile (favicon)
import sharp from "sharp";
const src = "public/brand/logo-original.jpg";
const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels } = info;
const bg = [data[0], data[1], data[2]];
const lum = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const bgL = lum(...bg);
const rgba = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) {
  const L = lum(data[i * channels], data[i * channels + 1], data[i * channels + 2]);
  const a = Math.max(0, Math.min(1, (bgL - L) / (bgL - 40)));
  rgba[i * 4] = rgba[i * 4 + 1] = rgba[i * 4 + 2] = 255;
  rgba[i * 4 + 3] = Math.round(a * 255);
}
const full = sharp(rgba, { raw: { width: W, height: H, channels: 4 } });
// find the gap between mark and wordmark: first fully empty row after row 300
const rowEmpty = (y) => { for (let x = 0; x < W; x++) if (rgba[(y * W + x) * 4 + 3] > 30) return false; return true; };
let split = 380; while (split < H && !rowEmpty(split)) split++;
const bbox = async (img) => { const { data: d, info: i } = await img.clone().raw().toBuffer({ resolveWithObject: true }); let x0 = i.width, x1 = 0, y0 = i.height, y1 = 0; for (let y = 0; y < i.height; y++) for (let x = 0; x < i.width; x++) if (d[(y * i.width + x) * 4 + 3] > 30) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 }; };
const mark = full.clone().extract({ left: 0, top: 0, width: W, height: split });
const markBox = await bbox(mark);
await mark.extract(markBox).png().toFile("public/brand/tfa-mask.png");
const word = full.clone().extract({ left: 0, top: split, width: W, height: H - split });
const wordBox = await bbox(word);
await word.clone().extract(wordBox).png().toFile("public/brand/tfa-wordmark-mask.png");
await full.clone().extract(await bbox(full)).png().toFile("public/brand/tfa-full-mask.png");
// favicon: navy mark on light tile
const m = await sharp("public/brand/tfa-mask.png").resize({ width: 200 }).png().toBuffer();
const mm = await sharp(m).metadata();
const navy = await sharp({ create: { width: mm.width, height: mm.height, channels: 4, background: "#00235f" } }).composite([{ input: m, blend: "dest-in" }]).png().toBuffer();
await sharp({ create: { width: 256, height: 256, channels: 4, background: "#f5f2eb" } }).composite([{ input: navy, gravity: "center" }]).png().toFile("src/app/icon.png");
console.log({ W, H, split, markBox });

// Original-colour versions (navy + grey on transparent) — the logo must never be recoloured.
const colour = Buffer.alloc(W * H * 4);
const NAVY = [0, 35, 95], GREY = [167, 168, 171];
const navyL = lum(...NAVY), greyL = lum(...GREY);
for (let i = 0; i < W * H; i++) {
  const r = data[i * channels], g = data[i * channels + 1], b = data[i * channels + 2];
  const L = lum(r, g, b);
  const isNavy = b - r > 15;
  const c = isNavy ? NAVY : GREY;
  const a = Math.max(0, Math.min(1, (bgL - L) / (bgL - (isNavy ? navyL : greyL))));
  colour[i * 4] = c[0]; colour[i * 4 + 1] = c[1]; colour[i * 4 + 2] = c[2]; colour[i * 4 + 3] = a < 0.04 ? 0 : Math.round(a * 255);
}
const cFull = sharp(colour, { raw: { width: W, height: H, channels: 4 } });
const cMark = cFull.clone().extract({ left: 0, top: 0, width: W, height: split });
await cMark.extract(markBox).png().toFile("public/brand/tfa-color-mark.png");
const cWordBuf = await cFull.clone().extract({ left: 0, top: split, width: W, height: H - split }).png().toBuffer();
await sharp(cWordBuf).extract(wordBox).png().toFile("public/brand/tfa-color-wordmark.png");
await cFull.clone().extract(await bbox(full)).png().toFile("public/brand/tfa-color-full.png");

// App icons + default social share image (1200x630)
const tile = async (size, file) => {
  const inner = await sharp("public/brand/tfa-color-mark.png").resize({ width: Math.round(size * 0.66) }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#f5f2eb" } }).composite([{ input: inner, gravity: "center" }]).png().toFile(file);
};
await tile(180, "src/app/apple-icon.png");
await tile(192, "public/brand/icon-192.png");
await tile(512, "public/brand/icon-512.png");
const ogLogo = await sharp("public/brand/tfa-color-full.png").resize({ height: 96 }).png().toBuffer();
const ogMeta = await sharp(ogLogo).metadata();
const plate = await sharp({ create: { width: ogMeta.width + 48, height: 144, channels: 4, background: "#f7f7f7" } }).composite([{ input: ogLogo, gravity: "center" }]).png().toBuffer();
await sharp("public/images/projects/dha-residence-01.jpg").resize(1200, 630, { fit: "cover", position: "centre" }).composite([{ input: plate, left: 48, top: 630 - 144 - 48 }]).jpeg({ quality: 86, mozjpeg: true }).toFile("public/og/the-fine-arch-og.jpg");
