import fs from 'node:fs';
import sharp from 'sharp';

const svg = fs.readFileSync('public/logo/aaagf-logo-original.svg', 'utf8');
const tmp = 'C:/Users/jahab/AppData/Local/Temp/opencode';

// 1) Email logo PNG at 400px wide (matches old 400x503 email logo size)
await sharp(Buffer.from(svg), { density: 300 })
  .resize({ width: 400 })
  .png({ compressionLevel: 9 })
  .toFile('public/logo/aaagf-logo-original.png');
const em = await sharp('public/logo/aaagf-logo-original.png').metadata();
console.log('email/intro png:', em.width + 'x' + em.height);

// 2) Transparent version for dark intro (strip full-canvas white bg path)
const noBg = svg.replace(/<path[^>]*fill="#FEFEFE"[^>]*\/>/, '');
await sharp(Buffer.from(noBg), { density: 300 })
  .resize({ width: 480 })
  .png({ compressionLevel: 9 })
  .toFile(`${tmp}/intro-logo-transparent.png`);
console.log('transparent logo written');

// 3) Cinematic intro background: dark + gold radial glow + faint gold world map
const W = 1920, H = 1080;
const glowSvg = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g" cx="50%" cy="55%" r="55%">
      <stop offset="0%" stop-color="#C9A227" stop-opacity="0.55"/>
      <stop offset="35%" stop-color="#8a6d1d" stop-opacity="0.22"/>
      <stop offset="70%" stop-color="#1a2230" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0b0d10" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="core" cx="50%" cy="55%" r="18%">
      <stop offset="0%" stop-color="#ffe9a8" stop-opacity="0.9"/>
      <stop offset="60%" stop-color="#C9A227" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#C9A227" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#0b0d10"/>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect width="${W}" height="${H}" fill="url(#core)"/>
</svg>`;

let mapOverlay = null;
try {
  const mapMeta = await sharp('public/earth/world-gold.png').metadata();
  const targetW = Math.round(W * 0.85);
  const targetH = Math.round(mapMeta.height * (targetW / mapMeta.width));
  const { data, info } = await sharp('public/earth/world-gold.png')
    .resize({ width: targetW, withoutEnlargement: false })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  // manual opacity: scale alpha channel by 0.18
  for (let i = 3; i < data.length; i += 4) data[i] = Math.round(data[i] * 0.18);
  const faded = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
  mapOverlay = {
    input: faded,
    blend: 'screen',
    top: Math.round((H - targetH) / 2),
    left: Math.round((W - targetW) / 2),
  };
} catch (e) {
  console.log('map overlay skipped:', e.message);
}

const base = sharp(Buffer.from(glowSvg));
const comps = [];
if (mapOverlay) comps.push(mapOverlay);
await base.composite(comps.length ? comps : [{ input: Buffer.from(`<svg width="1" height="1"></svg>`), top: 0, left: 0 }])
  .png({ compressionLevel: 9 })
  .toFile('public/intro/intro-bg.png');
const bg = await sharp('public/intro/intro-bg.png').metadata();
console.log('intro-bg:', bg.width + 'x' + bg.height);
