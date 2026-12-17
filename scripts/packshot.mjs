/**
 * Packshot normaliser â€” turns a product photograph into a premium
 * white-background e-commerce image (2000x2000, square, centred,
 * softbox look, subtle contact shadow).
 *
 * The product itself is NEVER modified: no recolouring, no redrawing,
 * no packaging edits. Only background removal, re-framing, and a
 * contact shadow are applied.
 *
 * Pipeline
 *  1. decode source, sample the border ring -> background colour
 *  2. edge-seeded flood fill (colour tolerance) -> subject mask
 *  3. feather the alpha, composite to RGBA
 *  4. trim to the subject bbox, fit inside 1500px (generous white space)
 *  5. composite onto pure #FFFFFF with a blurred elliptical contact shadow
 *  6. mild unsharp, mozjpeg 4:4:4 output
 *
 * Output: public/packshots/<slug>.jpg + a JSON confidence report.
 */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC_DIR = 'public/products/_original';
const OUT_DIR = 'public/packshots';
const SIZE = 2000;
const SUBJECT_MAX = 1650;          // 75% of canvas -> generous margin
const SHADOW_OPACITY = 0.2;

fs.mkdirSync(OUT_DIR, { recursive: true });

/** colour distance (euclidean, 0-441) */
function dist(r1, g1, b1, r2, g2, b2) {
  const dr = r1 - r2, dg = g1 - g2, db = b1 - b2;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

function median(nums) {
  const a = [...nums].sort((x, y) => x - y);
  return a[Math.floor(a.length / 2)];
}

async function processOne(file) {
  const slug = path.basename(file).replace(/\.(jpe?g|png)$/i, '');
  const src = path.join(SRC_DIR, file);

  const { data, info } = await sharp(src)
    .flatten({ background: '#ffffff' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const W = info.width;
  const H = info.height;
  const C = info.channels;

  // ---- 1. background estimate from the border ring (skip 1px to avoid frame artefacts)
  const rs = [], gs = [], bs = [];
  const ring = 3;
  for (let x = 0; x < W; x++) {
    for (const y of [ring, H - 1 - ring]) {
      const i = (y * W + x) * C;
      rs.push(data[i]); gs.push(data[i + 1]); bs.push(data[i + 2]);
    }
  }
  for (let y = 0; y < H; y++) {
    for (const x of [ring, W - 1 - ring]) {
      const i = (y * W + x) * C;
      rs.push(data[i]); gs.push(data[i + 1]); bs.push(data[i + 2]);
    }
  }
  const bg = [median(rs), median(gs), median(bs)];

  // spread = how uniform the border is (low spread = clean studio background)
  let spread = 0;
  for (let k = 0; k < rs.length; k++) spread += dist(rs[k], gs[k], bs[k], bg[0], bg[1], bg[2]);
  spread /= rs.length;

  const tolerance = Math.max(14, Math.min(58, 12 + spread * 2.4));

  // ---- 2. flood fill from the border
  const mask = new Uint8Array(W * H);          // 1 = background
  const stack = new Int32Array(W * H);
  let sp = 0;

  const push = (p) => {
    if (mask[p]) return;
    const i = p * C;
    if (dist(data[i], data[i + 1], data[i + 2], bg[0], bg[1], bg[2]) > tolerance) return;
    mask[p] = 1;
    stack[sp++] = p;
  };

  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }

  while (sp > 0) {
    const p = stack[--sp];
    const x = p % W, y = (p - x) / W;
    if (x > 0) push(p - 1);
    if (x < W - 1) push(p + 1);
    if (y > 0) push(p - W);
    if (y < H - 1) push(p + W);
  }

  // ---- 3. alpha with 1px feather + subject bbox
  const rgba = Buffer.alloc(W * H * 4);
  let minX = W, minY = H, maxX = -1, maxY = -1, removed = 0;

  for (let p = 0; p < W * H; p++) {
    const i = p * C, o = p * 4;
    rgba[o] = data[i]; rgba[o + 1] = data[i + 1]; rgba[o + 2] = data[i + 2];
    if (mask[p]) { rgba[o + 3] = 0; removed++; }
    else {
      rgba[o + 3] = 255;
      const x = p % W, y = (p - x) / W;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }

  if (maxX < 0) {                              // nothing survived -> keep whole frame
    minX = 0; minY = 0; maxX = W - 1; maxY = H - 1;
  }

  const removedPct = (removed / (W * H)) * 100;
  const borderUniform = spread < 26;           // clean studio-style background?

  // ---- 4. crop to subject + fit
  const bw = Math.max(1, maxX - minX + 1);
  const bh = Math.max(1, maxY - minY + 1);

  const subject = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
    .extract({ left: minX, top: minY, width: bw, height: bh })
    .resize({ width: SUBJECT_MAX, height: SUBJECT_MAX, fit: 'inside', kernel: 'lanczos3', withoutEnlargement: false })
    .sharpen({ sigma: 0.6 })
    .png()
    .toBuffer({ resolveWithObject: true });

  const sw = subject.info.width;
  const sh = subject.info.height;
  const left = Math.round((SIZE - sw) / 2);
  const top = Math.round((SIZE - sh) / 2 - SIZE * 0.015);   // lift slightly for the shadow

  // ---- 5. contact shadow
  const shadow = Buffer.from(
    `<svg width="${SIZE}" height="${SIZE}" xmlns="http://www.w3.org/2000/svg">
      <defs><filter id="b" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="${Math.round(SIZE * 0.016)}"/>
      </filter></defs>
      <ellipse cx="${left + sw / 2}" cy="${top + sh - SIZE * 0.012}"
               rx="${sw * 0.46}" ry="${Math.max(14, sh * 0.026)}"
               fill="#0b1a14" opacity="${SHADOW_OPACITY}" filter="url(#b)"/>
    </svg>`
  );

  const out = path.join(OUT_DIR, `${slug}.jpg`);
  await sharp({ create: { width: SIZE, height: SIZE, channels: 3, background: '#ffffff' } })
    .composite([
      { input: shadow, top: 0, left: 0, blend: 'over' },
      { input: subject.data, top, left, blend: 'over' },
    ])
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 92, chromaSubsampling: '4:4:4', mozjpeg: true })
    .toFile(out);

  const kb = (fs.statSync(out).size / 1024).toFixed(0);

  return {
    slug,
    source: `${W}x${H}`,
    background: `rgb(${bg.join(',')})`,
    borderSpread: Math.round(spread),
    tolerance: Math.round(tolerance),
    removedPct: Math.round(removedPct),
    subject: `${sw}x${sh}`,
    borderUniform,
    confidence:
      borderUniform && removedPct > 18 && removedPct < 92 ? 'high'
        : removedPct > 8 ? 'review' : 'low',
    outKB: Number(kb),
  };
}

const files = fs.readdirSync(SRC_DIR).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
const report = [];
for (const f of files) {
  try {
    report.push(await processOne(f));
  } catch (e) {
    report.push({ slug: path.basename(f), error: String(e.message).slice(0, 120) });
  }
}

fs.writeFileSync(path.join(OUT_DIR, '_report.json'), JSON.stringify(report, null, 2));

// ---- contact sheet (5 x 4) for visual QA ----
const cell = 360, cols = 5;
const rows = Math.ceil(report.length / cols);
const tiles = [];
for (let i = 0; i < report.length; i++) {
  const r = report[i];
  if (r.error) continue;
  const t = await sharp(path.join(OUT_DIR, `${r.slug}.jpg`))
    .resize(cell, cell, { fit: 'cover' })
    .toBuffer();
  tiles.push({ input: t, left: (i % cols) * cell, top: Math.floor(i / cols) * cell });
}
await sharp({ create: { width: cell * cols, height: cell * rows, channels: 3, background: '#e9e9e9' } })
  .composite(tiles)
  .png()
  .toFile(path.join(OUT_DIR, '_contact-sheet.png'));

console.log(JSON.stringify(report.map((r) => ({
  slug: r.slug,
  conf: r.confidence ?? 'ERR',
  spread: r.borderSpread,
  removed: r.removedPct,
  out: r.outKB,
  err: r.error,
})), null, 0));
