// Builds optimized portrait assets from hardik.jpeg in the project root.
// Applies subtle white-balance correction (neutralizing the slight magenta/red cast in the grey backdrop)
// while keeping natural skin tones, details, and contrast intact.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

// Neutralize [98, 90, 94] grey backdrop cast -> neutral ~[94, 94, 94]
const src = sharp('hardik.jpeg').recomb([
  [0.959, 0, 0],
  [0, 1.044, 0],
  [0, 0, 1.0],
]);

await src.clone().jpeg({ quality: 92 }).toFile(`${OUT}/hardik.jpeg`);

for (const w of [1100, 720, 420]) {
  await src.clone().resize({ width: w }).webp({ quality: 88 }).toFile(`${OUT}/portrait-${w}.webp`);
}

// Social share image (1200x630) on a dark backdrop
const portrait = await src.clone().resize({ width: 460, height: 630, fit: 'cover', position: 'top' }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="g" cx="78%" cy="45%" r="45%"><stop offset="0" stop-color="#e5132b" stop-opacity="0.45"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/></radialGradient></defs>
        <rect width="1200" height="630" fill="url(#g)"/>
      </svg>`),
    },
    { input: portrait, gravity: 'east' },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <rect width="1200" height="630" fill="url(#fade)"/>
        <defs><linearGradient id="fade" x1="0.55" y1="0" x2="0.72" y2="0"><stop offset="0" stop-color="#07070a" stop-opacity="1"/><stop offset="1" stop-color="#07070a" stop-opacity="0"/></linearGradient></defs>
        <text x="72" y="290" font-family="Impact, 'Arial Narrow', sans-serif" font-size="112" fill="#f4f1ec" letter-spacing="4">HARDIK TALWAR</text>
        <text x="78" y="344" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="24" fill="#ff3d5a" letter-spacing="14">THE SERIES</text>
        <text x="78" y="410" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#a7a6ad" letter-spacing="4">FULL-STACK DEVELOPER • PROBLEM SOLVER • OPEN SOURCE</text>
      </svg>`),
    },
  ])
  .jpeg({ quality: 85 })
  .toFile(`${OUT}/og-image.jpg`);
console.log('images built');
