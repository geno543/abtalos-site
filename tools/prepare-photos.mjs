// Turns the hall's renders into the site's pictures and sequences.
//   node tools/prepare-photos.mjs
// Every picture on the site comes from one scene, ../3d/build_hall.py (renders in ../3d/renders/hall):
//   public/photos/<name>-<width>.webp   stills, with src/site/photos.json listing widths and size
//   public/photos/arm-lines.webp        the arm's line drawing, white on transparent (the wipe)
//   public/seq/hall[-s|-l]/fNNN.webp    the hero film (final frames in ../3d/renders/hall_hq/hero): 1280 wide, 960 for phones, 1600 for large screens
//   public/seq/draft/fNNN.webp          the closing: a frame of light drafted over the empty plinth
//   public/seq/arm/fNNN.webp            the Lab: the arm closing
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const H = '../3d/renders/hall/';
const OUT = 'public/photos';
const WIDTHS = [640, 1000, 1400];
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const stills = ['wide', 'mind', 'arm', 'eyes', 'chat', 'flow', 'sensors', 'web', 'geo', 'course', 'exploded', 'joint'];
const manifest = {};
const put = async (name, input, quality = 84) => {
  const { width: w0, height: h0 } = await sharp(input).metadata();
  const widths = [...new Set([...WIDTHS.filter((w) => w < w0), w0])].sort((a, b) => a - b);
  for (const w of widths) await sharp(input).resize({ width: w }).webp({ quality }).toFile(`${OUT}/${name}-${w}.webp`);
  manifest[name] = { widths, w: w0, h: h0 };
  console.log(name, widths.join(','));
};
for (const name of stills) {
  const file = H + name + '.webp';
  // until a picture is rendered, its station's picture stands in, so the site always builds
  const standIn = H + (['exploded', 'joint'].includes(name) ? 'arm' : 'mind') + '.webp';
  if (!existsSync(file)) console.log(name, 'MISSING, stand-in used');
  await put(name, existsSync(file) ? file : standIn);
}

// the line drawing: Freestyle lines with alpha. Made white here; also flattened on the dark grid colour for the Lab.
if (existsSync(H + 'lines.png')) {
  const { data, info } = await sharp(H + 'lines.png').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) { data[i] = data[i + 1] = data[i + 2] = 255; }
  const white = await sharp(data, { raw: info }).png().toBuffer();
  await sharp(white).webp({ quality: 90, alphaQuality: 90 }).toFile(`${OUT}/arm-lines.webp`);
  await put('arm-drawing', await sharp(white).flatten({ background: '#0b0c0e' }).png().toBuffer(), 88);
}

const seq = async (from, to, width, quality, gain = 1) => {
  if (!existsSync(from)) { console.log(to, 'MISSING'); return 0; }
  rmSync(to, { recursive: true, force: true }); mkdirSync(to, { recursive: true });
  const files = readdirSync(from).filter((f) => /^f\d+\.(webp|png)$/.test(f)).sort();
  for (const [i, f] of files.entries()) await sharp(`${from}/${f}`).resize({ width, withoutEnlargement: true }).linear(gain, 0).webp({ quality }).toFile(`${to}/f${String(i).padStart(3, '0')}.webp`);
  console.log(to, files.length, 'frames');
  return files.length;
};
const hero = existsSync('../3d/renders/hall_hq/hero') && readdirSync('../3d/renders/hall_hq/hero').length >= 84 ? '../3d/renders/hall_hq/hero' : H + 'hero';
const counts = {
  hall: await seq(hero, 'public/seq/hall', 1280, 80),
  hallLarge: await seq(hero, 'public/seq/hall-l', 1600, 80),
  hallSmall: await seq(hero, 'public/seq/hall-s', 960, 74),
  draft: await seq(H + 'draft', 'public/seq/draft', 1280, 80, 1.55),   // the closing is lit a little brighter than rendered
  arm: await seq(H + 'assemble', 'public/seq/arm', 1280, 80),
};
// the posters: the film's last frame, the closing's resting frame, the Lab's first frame
if (counts.hall) await put('hall-end', `public/seq/hall-l/f${String(counts.hall - 1).padStart(3, '0')}.webp`, 82);
if (counts.draft) await put('draft', `public/seq/draft/f${String(Math.round((counts.draft - 1) * 0.46)).padStart(3, '0')}.webp`, 82);
await put('arm-apart', counts.arm ? 'public/seq/arm/f000.webp' : H + 'arm.webp', 82);

writeFileSync('src/site/photos.json', JSON.stringify(manifest, null, 2) + '\n');
writeFileSync('src/site/sequences.json', JSON.stringify(counts, null, 2) + '\n');
console.log('photos.json and sequences.json written');
