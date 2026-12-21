/**
 * Regenerates all favicon / touch-icon / OG assets from the new logo:
 *   public/logo/aaagf-logo-original.svg
 *
 * Outputs:
 *   public/favicon.ico              (16 + 32 + 48 PNG entries)
 *   public/favicon-16.png
 *   public/favicon-32.png
 *   public/apple-touch-icon.png     (180x180)
 *   public/icon-192.png
 *   public/icon-512.png
 *   public/icon.svg                 (square SVG favicon, logo contained — never stretched)
 *   public/og-image.png             (1200x630, new logo)
 *
 * Run: node scripts/gen-icons.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const logoPath = path.join(root, 'public', 'logo', 'aaagf-logo-original.svg');
const logoSvg = fs.readFileSync(logoPath);

const LOGO_W = 689;
const LOGO_H = 866;

/** Square PNG with the logo contained (aspect preserved) on a white tile. */
async function squarePng(size, padRatio = 0.08) {
  const inner = Math.round(size * (1 - padRatio * 2));
  const fitted = await sharp(logoSvg, { density: 600 })
    .resize(inner, inner, { fit: 'contain', background: '#ffffff' })
    .png()
    .toBuffer();
  return sharp({
    create: { width: size, height: size, channels: 4, background: '#ffffff' },
  })
    .composite([{ input: fitted, gravity: 'center' }])
    .png()
    .toBuffer();
}

/** ICO container with embedded PNG images (Vista+ format). */
function buildIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(entries.length, 4);
  let offset = 6 + 16 * entries.length;
  const dirs = [];
  for (const { size, buf } of entries) {
    const e = Buffer.alloc(16);
    e[0] = size >= 256 ? 0 : size;
    e[1] = size >= 256 ? 0 : size;
    e[2] = 0; // palette colors
    e[3] = 0; // reserved
    e.writeUInt16LE(1, 4); // color planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(buf.length, 8);
    e.writeUInt32LE(offset, 12);
    dirs.push(e);
    offset += buf.length;
  }
  return Buffer.concat([header, ...dirs, ...entries.map((e) => e.buf)]);
}

/** Square SVG favicon — logo contained, never stretched. */
function iconSvg() {
  const pad = 40;
  const h = 512 - pad * 2;
  const w = Math.round((h * LOGO_W) / LOGO_H);
  const x = Math.round((512 - w) / 2);
  const b64 = logoSvg.toString('base64');
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#FFFFFF"/>
  <image href="data:image/svg+xml;base64,${b64}" x="${x}" y="${pad}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>
</svg>
`;
}

/** 1200x630 Open Graph card matching the site's brand style, with the new logo. */
function ogSvg() {
  const cardX = 76;
  const cardY = 92;
  const cardW = 344;
  const cardH = 448;
  const logoH = 360;
  const logoW = Math.round((logoH * LOGO_W) / LOGO_H);
  const logoX = cardX + Math.round((cardW - logoW) / 2);
  const logoY = cardY + Math.round((cardH - logoH) / 2);
  const b64 = logoSvg.toString('base64');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#12293F"/>
  <rect width="1200" height="10" fill="#C9A227"/>
  <rect x="${cardX}" y="${cardY}" width="${cardW}" height="${cardH}" rx="26" fill="#FAFAF7"/>
  <image href="data:image/svg+xml;base64,${b64}" x="${logoX}" y="${logoY}" width="${logoW}" height="${logoH}" preserveAspectRatio="xMidYMid meet"/>
  <g font-family="Arial, Helvetica, sans-serif">
    <text x="470" y="228" fill="#C9A227" font-size="27" font-weight="bold" letter-spacing="4">SINGAPORE · EST. 2003</text>
    <text x="470" y="306" fill="#FFFFFF" font-size="64" font-weight="bold">Brand-name</text>
    <text x="470" y="378" fill="#FFFFFF" font-size="64" font-weight="bold">foodstuffs,</text>
    <text x="470" y="450" fill="#E8890C" font-size="64" font-weight="bold">moved worldwide.</text>
    <text x="470" y="508" fill="#E8EDF2" font-size="30">Import · Export · Distribution</text>
    <text x="470" y="556" fill="#8FA3B5" font-size="26">aaagf.sg · UEN 200309786E</text>
    <rect x="470" y="580" width="120" height="5" fill="#C9A227"/>
  </g>
</svg>
`;
}

async function main() {
  const out = (name) => path.join(root, 'public', name);

  // Square PNG favicons
  const p16 = await squarePng(16, 0.06);
  const p32 = await squarePng(32, 0.06);
  const p48 = await squarePng(48, 0.07);
  const p180 = await squarePng(180, 0.08);
  const p192 = await squarePng(192, 0.08);
  const p512 = await squarePng(512, 0.08);

  fs.writeFileSync(out('favicon-16.png'), p16);
  fs.writeFileSync(out('favicon-32.png'), p32);
  fs.writeFileSync(out('apple-touch-icon.png'), p180);
  fs.writeFileSync(out('icon-192.png'), p192);
  fs.writeFileSync(out('icon-512.png'), p512);

  fs.writeFileSync(
    out('favicon.ico'),
    buildIco([
      { size: 16, buf: p16 },
      { size: 32, buf: p32 },
      { size: 48, buf: p48 },
    ])
  );

  fs.writeFileSync(out('icon.svg'), iconSvg());

  await sharp(Buffer.from(ogSvg()))
    .png()
    .toFile(out('og-image.png'));

  console.log('Generated: favicon.ico, favicon-16/32.png, apple-touch-icon.png, icon-192/512.png, icon.svg, og-image.png');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
