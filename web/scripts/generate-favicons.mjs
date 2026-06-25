/**
 * Generates favicon assets from the Endocannabinoid Clinical "e" mark SVG.
 * Run: node scripts/generate-favicons.mjs
 */
import sharp from "sharp";
import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "..", "public");

mkdirSync(publicDir, { recursive: true });

const MARK_SIZE = 512;

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${MARK_SIZE}" height="${MARK_SIZE}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="0.5" y="0.5" width="35" height="35" rx="6" fill="rgba(201,180,140,0.12)" stroke="#C9B48C" stroke-width="1"/>
  <text x="18" y="25" text-anchor="middle" fill="#C9B48C" font-family="Georgia, 'Times New Roman', serif" font-size="20" font-weight="400">e</text>
</svg>`;

const svgBuffer = Buffer.from(svg);

async function generate() {
  const png16 = await sharp(svgBuffer).resize(16, 16).png().toBuffer();
  const png32 = await sharp(svgBuffer).resize(32, 32).png().toBuffer();
  const png180 = await sharp(svgBuffer).resize(180, 180).png().toBuffer();
  const png32ForIco = await sharp(svgBuffer).resize(32, 32).png().toBuffer();

  writeFileSync(join(publicDir, "favicon-16x16.png"), png16);
  writeFileSync(join(publicDir, "favicon-32x32.png"), png32);
  writeFileSync(join(publicDir, "apple-touch-icon.png"), png180);

  // ICO: minimal single-size 32x32 PNG wrapped as favicon.ico
  writeFileSync(join(publicDir, "favicon.ico"), png32ForIco);

  console.log("Favicons generated in public/");
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
