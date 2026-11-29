// photos-src/<name>.(jpg|jpeg|png|webp) → public/photos/<name>-<width>.webp, at the widths
// below that do not enlarge the source. Use them in srcset; credit stock photos in CREDITS.md.
//   node tools/images.mjs [--quality 78] [--widths 480,800,1200,1600,2400] [--grade mono|warm]
// --grade bakes one look into every photo, so a set of stock from different shoots reads as one:
//   mono  black and white with a firmer contrast (industrial, precise registers)
//   warm  a slight warm cast and lifted shadows (hospitality, calm registers)
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import sharp from 'sharp';

const args = process.argv.slice(2);
const flag = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const quality = Number(flag('--quality', '78'));
const widths = flag('--widths', '480,800,1200,1600,2400').split(',').map(Number);
const grade = flag('--grade', 'none');
const src = 'photos-src';
const out = 'public/photos';
if (!existsSync(src)) {
  mkdirSync(src, { recursive: true });
  console.log(`put source photos in ${src}/ and run this again`);
  process.exit(0);
}
mkdirSync(out, { recursive: true });

const graded = (img) => {
  if (grade === 'mono') return img.grayscale().linear(1.18, -18);
  if (grade === 'warm') return img.modulate({ saturation: 0.92 }).tint({ r: 255, g: 240, b: 220 }).linear(0.95, 10);
  return img;
};

for (const file of readdirSync(src).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
  const input = join(src, file);
  const name = basename(file, extname(file));
  const { width: w0 } = await sharp(input).metadata();
  const sizes = widths.filter((w) => w <= (w0 ?? 0));
  if (!sizes.length) sizes.push(w0);
  for (const w of sizes) {
    const target = join(out, `${name}-${w}.webp`);
    await graded(sharp(input).rotate().resize({ width: w })).webp({ quality }).toFile(target);
    console.log(`${target}  ${(statSync(target).size / 1024).toFixed(0)} KB`);
  }
}
