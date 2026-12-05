// Generates original, license-free architectural placeholder imagery (JPEG) via SVG -> sharp.
// Run: node scripts/generate-images.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve("public/images");
await mkdir(OUT, { recursive: true });

const rng = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const f = (n) => n.toFixed(1);

const P = {
  dusk:   { sky: ["#1d2a3d", "#7a6f7d", "#e0b48c"], wall: "#d9d0c1", wall2: "#a69b8a", dark: "#1a1816", glow: "#ffcf8a", ground: "#2b2a28", water: "#33465c" },
  sand:   { sky: ["#b9c7d0", "#e6dfd0", "#f3ead7"], wall: "#eae0cd", wall2: "#c9b99c", dark: "#3a332b", glow: "#fff2cf", ground: "#cdbf9f", water: "#9fb5bd" },
  noir:   { sky: ["#0c0d10", "#20242b", "#4a4e57"], wall: "#2a2b2e", wall2: "#17181a", dark: "#0a0a0b", glow: "#ffb866", ground: "#111214", water: "#1b232c" },
  terra:  { sky: ["#c98e68", "#e8b98f", "#f4d9b6"], wall: "#c47a54", wall2: "#9a5a3b", dark: "#3a2218", glow: "#ffe3b0", ground: "#d9b690", water: "#b5835f" },
  sage:   { sky: ["#a9b8ab", "#d6dccf", "#eef0e4"], wall: "#cfd5c2", wall2: "#97a38b", dark: "#2c3328", glow: "#fff6d6", ground: "#b4bba4", water: "#8fa59b" },
  linen:  { sky: ["#d8d4cc", "#ebe7de", "#f6f3ec"], wall: "#efeae0", wall2: "#cfc7b8", dark: "#4a443b", glow: "#fff8e6", ground: "#d9d1c0", water: "#c3c0b8" },
  steel:  { sky: ["#25313f", "#5c7087", "#aebfce"], wall: "#7e8f9f", wall2: "#4c5b6a", dark: "#12181f", glow: "#e9f4ff", ground: "#2a323b", water: "#34495e" },
};

const defs = (W, H, c, id) => `
<defs>
 <linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sky[0]}"/><stop offset=".55" stop-color="${c.sky[1]}"/><stop offset="1" stop-color="${c.sky[2]}"/></linearGradient>
 <linearGradient id="shade${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
 <radialGradient id="vig${id}" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient>
 <radialGradient id="glow${id}"><stop offset="0" stop-color="${c.glow}" stop-opacity=".9"/><stop offset="1" stop-color="${c.glow}" stop-opacity="0"/></radialGradient>
 <filter id="grain${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .09 0"/></filter>
 <filter id="blur${id}"><feGaussianBlur stdDeviation="${W / 260}"/></filter>
</defs>`;
const finish = (W, H, id) => `<rect width="${W}" height="${H}" fill="url(#vig${id})"/><rect width="${W}" height="${H}" filter="url(#grain${id})"/>`;

function villa(W, H, c, seed) {
  const r = rng(seed), id = seed, hz = H * 0.62;
  let s = defs(W, H, c, id) + `<rect width="${W}" height="${H}" fill="url(#sky${id})"/>`;
  // distant hills
  s += `<path d="M0 ${hz} L0 ${hz - H * .06} Q${W * .25} ${hz - H * .12} ${W * .5} ${hz - H * .05} T${W} ${hz - H * .08} L${W} ${hz}Z" fill="${c.wall2}" opacity=".35"/>`;
  s += `<rect y="${hz}" width="${W}" height="${H - hz}" fill="${c.ground}"/>`;
  // pool (reflective)
  const poolTop = hz + H * .1;
  s += `<rect x="${W * .08}" y="${poolTop}" width="${W * .84}" height="${H * .2}" fill="${c.water}"/>`;
  // building volumes
  const baseY = hz + H * .04;
  const x0 = W * (.12 + r() * .05), w1 = W * .5, h1 = H * .13;
  const vols = [
    { x: x0, y: baseY - h1, w: w1, h: h1, wall: c.wall },
    { x: x0 + w1 * .22, y: baseY - h1 * 2.05, w: w1 * .8, h: h1 * .88, wall: c.wall2 },
    { x: x0 - W * .04, y: baseY - h1 * 2.35, w: w1 * 1.1, h: H * .03, wall: c.dark },
    { x: x0 + w1 * .95, y: baseY - h1 * 1.4, w: W * .22, h: h1 * 1.4, wall: c.wall },
  ];
  for (const v of vols) s += `<rect x="${f(v.x)}" y="${f(v.y)}" width="${f(v.w)}" height="${f(v.h)}" fill="${v.wall}"/><rect x="${f(v.x)}" y="${f(v.y)}" width="${f(v.w)}" height="${f(v.h)}" fill="url(#shade${id})"/>`;
  // glazing
  const glaze = (x, y, w, h) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${c.dark}"/><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${c.glow}" opacity="${f(.35 + r() * .5)}"/>` + `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="url(#glow${id})" opacity=".5"/>`;
  s += glaze(x0 + w1 * .06, baseY - h1 * .88, w1 * .5, h1 * .82);
  s += glaze(x0 + w1 * .6, baseY - h1 * .88, w1 * .3, h1 * .82);
  s += glaze(x0 + w1 * .28, baseY - h1 * 1.95, w1 * .62, h1 * .7);
  for (let i = 1; i < 9; i++) s += `<rect x="${f(x0 + w1 * .06 + (w1 * .5 / 9) * i)}" y="${f(baseY - h1 * .88)}" width="2" height="${f(h1 * .82)}" fill="${c.dark}"/>`;
  // reflection
  s += `<g transform="translate(0 ${f(2 * poolTop + H * .2 * 0 - 2 * baseY + 2 * baseY)})" opacity="0"></g>`;
  s += `<g opacity=".28" filter="url(#blur${id})" clip-path="inset(0)"><g transform="translate(0 ${f(baseY * 2 + H * .03)}) scale(1 -1)">` +
    vols.slice(0, 2).map((v) => `<rect x="${f(v.x)}" y="${f(v.y)}" width="${f(v.w)}" height="${f(v.h)}" fill="${v.wall}"/>`).join("") + `</g></g>`;
  s += `<rect y="${f(poolTop + H * .2)}" width="${W}" height="${H}" fill="${c.ground}"/>`;
  // foreground trees
  for (let i = 0; i < 3; i++) s += `<ellipse cx="${f(W * (.06 + r() * .9))}" cy="${f(hz + H * .03)}" rx="${f(W * .03)}" ry="${f(H * .05)}" fill="${c.dark}" opacity=".6"/>`;
  return s + finish(W, H, id);
}

function interior(W, H, c, seed) {
  const r = rng(seed), id = seed, fl = H * .72;
  let s = defs(W, H, c, id) + `<rect width="${W}" height="${H}" fill="${c.wall}"/>`;
  s += `<rect y="${fl}" width="${W}" height="${H - fl}" fill="${c.ground}"/>`;
  const n = 3, aw = W * .2, gap = (W - n * aw) / (n + 1);
  for (let i = 0; i < n; i++) {
    const x = gap + i * (aw + gap), top = H * .14;
    s += `<path d="M${f(x)} ${f(fl)} V${f(top + aw / 2)} A${f(aw / 2)} ${f(aw / 2)} 0 0 1 ${f(x + aw)} ${f(top + aw / 2)} V${f(fl)}Z" fill="${c.sky[1]}"/>`;
    s += `<path d="M${f(x)} ${f(fl)} V${f(top + aw / 2)} A${f(aw / 2)} ${f(aw / 2)} 0 0 1 ${f(x + aw)} ${f(top + aw / 2)} V${f(fl)}Z" fill="${c.glow}" opacity=".55"/>`;
    s += `<path d="M${f(x + aw * .5)} ${f(top)} V${f(fl)}" stroke="${c.dark}" stroke-width="3" opacity=".7"/>`;
    // light shaft on floor
    s += `<polygon points="${f(x)},${f(fl)} ${f(x + aw)},${f(fl)} ${f(x + aw * 1.5 + 60)},${f(H)} ${f(x + aw * .5 - 60)},${f(H)}" fill="${c.glow}" opacity=".16"/>`;
  }
  // furniture
  const sx = W * (.3 + r() * .1);
  s += `<rect x="${f(sx)}" y="${f(fl - H * .09)}" width="${f(W * .34)}" height="${f(H * .1)}" rx="6" fill="${c.wall2}"/><rect x="${f(sx)}" y="${f(fl - H * .17)}" width="${f(W * .34)}" height="${f(H * .05)}" rx="6" fill="${c.wall2}" opacity=".8"/>`;
  s += `<ellipse cx="${f(W * .7)}" cy="${f(fl + H * .08)}" rx="${f(W * .08)}" ry="${f(H * .02)}" fill="${c.dark}" opacity=".5"/><rect x="${f(W * .66)}" y="${f(fl + H * .02)}" width="${f(W * .08)}" height="${f(H * .06)}" fill="${c.dark}" opacity=".75"/>`;
  // pendant
  s += `<line x1="${f(W * .5)}" y1="0" x2="${f(W * .5)}" y2="${f(H * .32)}" stroke="${c.dark}" stroke-width="2"/><circle cx="${f(W * .5)}" cy="${f(H * .34)}" r="${f(W * .03)}" fill="${c.glow}"/><circle cx="${f(W * .5)}" cy="${f(H * .34)}" r="${f(W * .12)}" fill="url(#glow${id})" opacity=".6"/>`;
  return s + finish(W, H, id);
}

function tower(W, H, c, seed) {
  const id = seed, vx = W * .5;
  let s = defs(W, H, c, id) + `<rect width="${W}" height="${H}" fill="url(#sky${id})"/>`;
  const cols = 9;
  // two faces converging upward
  const face = (x0, x1, shade) => {
    let g = `<polygon points="${x0},${H} ${x1},${H} ${vx + (x1 - vx) * .08},0 ${vx + (x0 - vx) * .08},0" fill="${shade}"/>`;
    for (let i = 0; i <= cols; i++) {
      const t = i / cols, bx = x0 + (x1 - x0) * t, tx = vx + (bx - vx) * .08;
      g += `<line x1="${f(bx)}" y1="${H}" x2="${f(tx)}" y2="0" stroke="${c.dark}" stroke-width="3" opacity=".7"/>`;
    }
    for (let j = 1; j < 26; j++) {
      const t = Math.pow(j / 26, 1.7), y = H - t * H;
      g += `<polygon points="${f(vx + (x0 - vx) * (1 - t * .92))},${f(y)} ${f(vx + (x1 - vx) * (1 - t * .92))},${f(y)} ${f(vx + (x1 - vx) * (1 - t * .92))},${f(y - 3)} ${f(vx + (x0 - vx) * (1 - t * .92))},${f(y - 3)}" fill="${c.dark}" opacity=".55"/>`;
    }
    return g;
  };
  s += face(-W * .1, vx - 6, c.wall) + face(vx + 6, W * 1.1, c.wall2);
  s += `<polygon points="${vx - 6},${H} ${vx + 6},${H} ${vx + 1},0 ${vx - 1},0" fill="${c.glow}" opacity=".7"/>`;
  s += `<rect width="${W}" height="${H}" fill="${c.glow}" opacity=".06"/>`;
  return s + finish(W, H, id);
}

function pavilion(W, H, c, seed) {
  const r = rng(seed), id = seed, hz = H * .66;
  let s = defs(W, H, c, id) + `<rect width="${W}" height="${H}" fill="url(#sky${id})"/>`;
  s += `<rect y="${hz}" width="${W}" height="${H - hz}" fill="${c.water}"/>`;
  s += `<g opacity=".25"><rect x="${f(W * .1)}" y="${f(hz + 6)}" width="${f(W * .8)}" height="${f(H * .03)}" fill="${c.dark}"/></g>`;
  const roofY = H * .3;
  s += `<rect x="${f(W * .08)}" y="${f(roofY)}" width="${f(W * .84)}" height="${f(H * .035)}" fill="${c.wall}"/><rect x="${f(W * .08)}" y="${f(roofY + H * .035)}" width="${f(W * .84)}" height="${f(H * .012)}" fill="${c.dark}" opacity=".5"/>`;
  const cols = 8;
  for (let i = 0; i < cols; i++) { const x = W * (.12 + (.76 / (cols - 1)) * i); s += `<rect x="${f(x)}" y="${f(roofY + H * .047)}" width="${f(W * .008)}" height="${f(hz - roofY - H * .047)}" fill="${c.dark}" opacity=".85"/><rect x="${f(x)}" y="${f(hz)}" width="${f(W * .008)}" height="${f(hz - roofY - H * .047)}" fill="${c.dark}" opacity=".18"/>`; }
  s += `<rect x="${f(W * .3)}" y="${f(roofY + H * .047)}" width="${f(W * .4)}" height="${f(hz - roofY - H * .047)}" fill="${c.glow}" opacity=".35"/>`;
  s += `<rect y="${f(hz - 4)}" width="${W}" height="8" fill="${c.wall2}"/>`;
  for (let i = 0; i < 40; i++) s += `<rect x="${f(r() * W)}" y="${f(hz + 14 + r() * (H - hz - 20))}" width="${f(W * (.02 + r() * .05))}" height="1.6" fill="#fff" opacity="${f(.05 + r() * .12)}"/>`;
  return s + finish(W, H, id);
}

function stair(W, H, c, seed) {
  const id = seed, n = 14;
  let s = defs(W, H, c, id) + `<rect width="${W}" height="${H}" fill="${c.wall}"/>`;
  s += `<polygon points="0,0 ${W * .42},0 ${W * .42},${H} 0,${H}" fill="${c.wall2}" opacity=".55"/>`;
  s += `<polygon points="${W * .62},0 ${W},0 ${W},${H} ${W * .85},${H}" fill="${c.glow}" opacity=".5"/>`;
  for (let i = 0; i < n; i++) {
    const x = W * .1 + (i * W * .8) / n, y = H * .86 - (i * H * .66) / n, w = W * .8 / n + 2, h = H * .66 / n;
    s += `<rect x="${f(x)}" y="${f(y)}" width="${f(w + W * .04)}" height="${f(H * .022)}" fill="${c.dark}" opacity=".9"/><rect x="${f(x)}" y="${f(y + H * .022)}" width="${f(w)}" height="${f(h - H * .022)}" fill="${c.ground}" opacity=".92"/><rect x="${f(x)}" y="${f(y + h * .7)}" width="${f(w)}" height="${f(h * .3)}" fill="#000" opacity=".16"/>`;
  }
  s += `<polygon points="${W * .1},${H * .86 + H * .022} ${W * .9},${H * .2 + H * .022} ${W * .9},${H} ${W * .1},${H}" fill="${c.dark}" opacity=".2"/>`;
  s += `<line x1="${W * .08}" y1="${H * .78}" x2="${W * .88}" y2="${H * .12}" stroke="${c.dark}" stroke-width="4"/>`;
  return s + finish(W, H, id);
}

function kitchen(W, H, c, seed) {
  const r = rng(seed), id = seed, fl = H * .75;
  let s = defs(W, H, c, id) + `<rect width="${W}" height="${H}" fill="${c.wall}"/>`;
  s += `<rect y="${fl}" width="${W}" height="${H - fl}" fill="${c.ground}"/>`;
  const cols = 6, cw = W / cols;
  for (let i = 0; i < cols; i++) s += `<rect x="${f(i * cw + 6)}" y="${f(H * .1)}" width="${f(cw - 12)}" height="${f(H * .26)}" fill="${c.wall2}" opacity=".9"/><rect x="${f(i * cw + 6)}" y="${f(H * .4)}" width="${f(cw - 12)}" height="${f(fl - H * .4 - H * .02)}" fill="${c.wall2}" opacity="${f(.5 + r() * .3)}"/>`;
  s += `<rect x="0" y="${f(H * .38)}" width="${W}" height="${f(H * .012)}" fill="${c.dark}" opacity=".6"/><rect x="0" y="${f(H * .38 + H * .012)}" width="${W}" height="${f(H * .04)}" fill="${c.glow}" opacity=".55"/>`;
  s += `<rect x="${f(W * .12)}" y="${f(fl - H * .13)}" width="${f(W * .76)}" height="${f(H * .15)}" fill="${c.dark}"/><rect x="${f(W * .1)}" y="${f(fl - H * .15)}" width="${f(W * .8)}" height="${f(H * .03)}" fill="${c.wall}"/>`;
  for (let i = 0; i < 3; i++) { const x = W * (.28 + i * .22); s += `<line x1="${f(x)}" y1="0" x2="${f(x)}" y2="${f(H * .08)}" stroke="${c.dark}" stroke-width="2"/><path d="M${f(x - W * .035)} ${f(H * .13)} A${f(W * .035)} ${f(W * .035)} 0 0 1 ${f(x + W * .035)} ${f(H * .13)}Z" fill="${c.dark}"/><circle cx="${f(x)}" cy="${f(H * .14)}" r="${f(W * .09)}" fill="url(#glow${id})" opacity=".55"/>`; }
  return s + finish(W, H, id);
}

function louvres(W, H, c, seed) {
  const id = seed, n = 28;
  let s = defs(W, H, c, id) + `<rect width="${W}" height="${H}" fill="${c.wall2}"/>`;
  for (let i = 0; i < n; i++) { const x = (W / n) * i, w = W / n; s += `<rect x="${f(x)}" y="0" width="${f(w * .52)}" height="${H}" fill="${c.wall}"/><rect x="${f(x + w * .52)}" y="0" width="${f(w * .12)}" height="${H}" fill="${c.dark}" opacity=".55"/><rect x="${f(x)}" y="0" width="${f(w * .52)}" height="${H}" fill="${c.glow}" opacity="${f(.04 + (i / n) * .25)}"/>`; }
  s += `<rect y="${H * .55}" width="${W}" height="${H * .02}" fill="${c.dark}"/><rect y="${H * .9}" width="${W}" height="${H * .1}" fill="${c.dark}" opacity=".6"/>`;
  return s + finish(W, H, id);
}

function courtyard(W, H, c, seed) {
  const r = rng(seed), id = seed, fl = H * .78;
  let s = defs(W, H, c, id) + `<rect width="${W}" height="${H}" fill="${c.wall}"/>`;
  s += `<rect x="${W * .3}" y="${H * .12}" width="${W * .4}" height="${fl - H * .12}" fill="url(#sky${id})"/>`;
  s += `<circle cx="${f(W * .5)}" cy="${f(H * .36)}" r="${f(W * .12)}" fill="${c.dark}" opacity=".85"/><rect x="${f(W * .495)}" y="${f(H * .4)}" width="${f(W * .01)}" height="${f(fl - H * .4)}" fill="${c.dark}" opacity=".85"/>`;
  for (let i = 0; i < 18; i++) s += `<circle cx="${f(W * (.4 + r() * .2))}" cy="${f(H * (.24 + r() * .22))}" r="${f(W * (.01 + r() * .02))}" fill="${c.dark}" opacity=".8"/>`;
  s += `<rect x="0" y="0" width="${W * .3}" height="${H}" fill="${c.wall2}" opacity=".5"/><rect x="${W * .7}" y="0" width="${W * .3}" height="${H}" fill="${c.wall2}" opacity=".25"/>`;
  s += `<rect y="${fl}" width="${W}" height="${H - fl}" fill="${c.ground}"/><polygon points="${W * .3},${fl} ${W * .7},${fl} ${W * .86},${H} ${W * .14},${H}" fill="${c.glow}" opacity=".3"/>`;
  s += `<rect x="${W * .06}" y="${fl - H * .2}" width="${W * .18}" height="${H * .2}" fill="${c.dark}" opacity=".8"/><rect x="${W * .06}" y="${fl - H * .2}" width="${W * .18}" height="${H * .2}" fill="${c.glow}" opacity=".35"/>`;
  return s + finish(W, H, id);
}

const IMAGES = [
  ["hero-villa", villa, "dusk", 2400, 1500, 11],
  ["villa-dusk", villa, "dusk", 1600, 1100, 12],
  ["villa-sand", villa, "sand", 1600, 1100, 13],
  ["villa-noir", villa, "noir", 1600, 1100, 14],
  ["villa-terra", villa, "terra", 1600, 1100, 15],
  ["interior-arches", interior, "linen", 1600, 1100, 21],
  ["interior-warm", interior, "terra", 1100, 1500, 22],
  ["interior-sage", interior, "sage", 1600, 1100, 23],
  ["interior-noir", interior, "noir", 1600, 1100, 24],
  ["tower-steel", tower, "steel", 1100, 1500, 31],
  ["tower-dusk", tower, "dusk", 1600, 1100, 32],
  ["pavilion-lake", pavilion, "sage", 1600, 1100, 41],
  ["pavilion-sand", pavilion, "sand", 1600, 1100, 42],
  ["stair-light", stair, "linen", 1100, 1500, 51],
  ["stair-noir", stair, "noir", 1600, 1100, 52],
  ["kitchen-stone", kitchen, "sand", 1600, 1100, 61],
  ["kitchen-oak", kitchen, "terra", 1600, 1100, 62],
  ["louvres-sand", louvres, "sand", 1100, 1500, 71],
  ["louvres-noir", louvres, "noir", 1600, 1100, 72],
  ["courtyard-olive", courtyard, "sage", 1100, 1500, 81],
  ["courtyard-terra", courtyard, "terra", 1600, 1100, 82],
  ["studio-portrait", interior, "sand", 1100, 1400, 91],
];

for (const [name, fn, pal, W, H, seed] of IMAGES) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${fn(W, H, P[pal], seed)}</svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUT, `${name}.jpg`));
  console.log("✓", name, `${W}x${H}`);
}
