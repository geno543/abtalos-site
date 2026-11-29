// Turns the renders into the site's pictures: public/photos/<name>-<width>.webp, plus
// src/site/photos.json listing each picture's widths and size so <Img> never points at a missing file.
//   node tools/prepare-photos.mjs
// Sources:
//   ../3d/renders/family/   the things, one family, one camera rule (3d/build_family.py)
//   ../3d/renders/unit/     Unit 01 for the Lab: assembled, opened and its senses (3d/build_unit.py)
//   ../brand/logo/renders/  the symbol in chrome (About)
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const F = '../3d/renders/family/';
const U = '../3d/renders/unit/';
const OUT = 'public/photos';
const WIDTHS = [640, 1000, 1400, 1920];
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const pick = (...paths) => paths.find((p) => existsSync(p));
const sources = {
  assistant: F + 'assistant.png',
  robot: F + 'robot.png',
  'device-off': pick(F + 'device-front.png', F + 'device.png'),
  device: pick(F + 'device-on.png', F + 'device-front.png', F + 'device.png'),
  'assistant-s1': F + 'assistant-s1.png',
  'assistant-s2': F + 'assistant-s2.png',
  'assistant-s3': F + 'assistant-s3.png',
  'assistant-s4': F + 'assistant-s4.png',
  'course-s2': F + 'course-s2.png',
  'course-s3': F + 'course-s3.png',
  'device-side': pick(F + 'device-side.png', F + 'device-side.png.tmp', F + 'device.png'),
  course: pick(F + 'redo/course.png', F + 'course.png'),
  app: F + 'app.png',
  flow: F + 'flow.png',
  geo: F + 'geo.png',
  'unit-hero': U + 'hero.png',
  'unit-open': pick(U + 'v52/open.png', U + 'open.png'),
  'unit-thermal': U + 'thermal.png',
  'unit-points': U + 'points.png',
  'unit-drawing': U + 'drawing.png',
  symbol: '../brand/logo/renders/chrome-END.png',
};

const manifest = {};
for (const [name, file] of Object.entries(sources)) {
  if (!file || !existsSync(file)) { console.log(name, 'missing'); continue; }
  // The renders are pure black; the page is #0a0a0b. Lighten them onto the page colour here, once,
  // so no box edge shows and no blend mode runs in the browser (it made scrolling stutter).
  const src = await sharp(file).flatten({ background: name === 'unit-drawing' ? '#ffffff' : '#000000' }).png().toBuffer();
  const { width: w0, height: h0 } = await sharp(src).metadata();
  const buf = name === 'unit-drawing' ? src : await sharp({ create: { width: w0, height: h0, channels: 3, background: '#0a0a0b' } }).composite([{ input: src, blend: 'lighten' }]).png().toBuffer();
  const widths = [...new Set([...WIDTHS.filter((w) => w < w0), w0])].sort((a, b) => a - b);
  for (const w of widths) await sharp(buf).resize({ width: w }).webp({ quality: 82 }).toFile(`${OUT}/${name}-${w}.webp`);
  manifest[name] = { widths, w: w0, h: h0 };
  console.log(name, widths.join(','));
}
writeFileSync('src/site/photos.json', JSON.stringify(manifest, null, 2) + '\n');
console.log('photos.json written');

// the robot's head turn (3d/build_family.py --shots look) → public/seq/look/fNNN.webp, on the page colour
const LOOK = F + 'look';
if (existsSync(LOOK)) {
  mkdirSync('public/seq/look', { recursive: true });
  const { readdirSync } = await import('node:fs');
  const files = readdirSync(LOOK).filter((f) => /^f\d+\.png$/.test(f)).sort();
  for (const [i, f] of files.entries()) {
    const src = await sharp(`${LOOK}/${f}`).resize({ width: 1120 }).png().toBuffer();
    const { width, height } = await sharp(src).metadata();
    await sharp({ create: { width, height, channels: 3, background: '#0a0a0b' } }).composite([{ input: src, blend: 'lighten' }]).webp({ quality: 78 }).toFile(`public/seq/look/f${String(i).padStart(3, '0')}.webp`);
  }
  console.log('look', files.length, 'frames');
}
