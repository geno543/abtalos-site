// Blender image sequences (../3d/renders/<name>/f0001.png …) → public/seq/<name>/f000.webp …,
// scrubbed by scroll in src/components/sequence.tsx.
//   node tools/prepare-sequences.mjs fly orbit
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import sharp from 'sharp';

const names = process.argv.slice(2);
for (const name of names) {
  const src = `../3d/renders/${name}`;
  if (!existsSync(src)) {
    console.log(`${name}: no renders yet`);
    continue;
  }
  const files = readdirSync(src).filter((f) => /^f\d+\.png$/.test(f)).sort();
  const out = `public/seq/${name}`;
  mkdirSync(out, { recursive: true });
  let bytes = 0;
  for (const [i, f] of files.entries()) {
    const target = `${out}/f${String(i).padStart(3, '0')}.webp`;
    await sharp(`${src}/${f}`).resize({ width: 1280 }).webp({ quality: 72 }).toFile(target);
    bytes += statSync(target).size;
  }
  console.log(`${name}: ${files.length} frames, ${(bytes / 1024 / 1024).toFixed(1)} MB`);
}
