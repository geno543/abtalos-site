// The AB Talos logo, v3.1 (30 Nov 2026), from brand/logo/final/ as supplied: never retyped in a font,
// and never with the letters "AB" beside the symbol (the symbol says AB, the word says TALOS).
// - Lockup: the Endless symbol + TALOS, as an <img> of the supplied SVG. Black on light, white on dark.
// - DrawingSymbol: the hero's symbol drawing itself (the guide's MOTION section): the centre line
//   traces the A, crosses, traces the B, then gives way to the filled outline, where the joint gap
//   opens at the crossing. CSS only (globals.css, `.symbol-draw`); without `html.motion` the filled
//   outline simply shows.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const LOCKUP_W = 520.98;
const LOCKUP_H = 116.75;

export function Lockup({ tone, height = 28 }: { tone: 'black' | 'white'; height?: number }) {
  return (
    <img
      src={`/brand/abtalos-lockup-${tone}.svg`}
      alt="AB Talos"
      width={Math.round((height * LOCKUP_W) / LOCKUP_H)}
      height={height}
      className="lockup"
    />
  );
}

// From brand/logo/src/build_final_endless.py: LOOP_FINAL (the centre line, stroke width SW 13.5)
// and SYM_D (the final filled outline, the same path as abtalos-symbol-*.svg).
const LOOP_FINAL =
  'M 30,108 L 47,108 L 77,56 L 101,14 Q 106,6 115,6 L 128,6 A 25,25 0 0 1 128,56 A 26,26 0 0 1 128,108 L 113,108 Q 104,108 99,100 L 77,56 L 50.997,6.358 A 3.0,3.0 0 0 0 45.555,6.633 L 8.733,98.393 A 7.0,7.0 0 0 0 15.230,108.000 Z';
const SYM_D =
  'M15.23 114.75Q7.93 114.75 3.84 108.7Q-0.25 102.65 2.47 95.88L39.29 4.12Q41.61 -1.67 47.85 -1.99Q54.08 -2.3 56.98 3.23L74.6 36.87L66.58 50.65L48.79 16.69L15 100.91Q14.95 101.03 15.02 101.14Q15.1 101.25 15.23 101.25H43.1L52.17 85.53L52.17 85.53L60.19 71.62L71.15 52.63L81.97 33.69L89.54 20.45L95.14 10.65Q95.21 10.54 95.28 10.42Q102.26 -0.75 115 -0.75H128Q141.15 -0.75 150.45 8.55Q159.75 17.85 159.75 31Q159.75 44.15 150.45 53.45Q149.16 54.75 147.79 55.86Q149.53 57.21 151.16 58.84Q160.75 68.43 160.75 82Q160.75 95.57 151.16 105.16Q141.57 114.75 128 114.75H113Q100.26 114.75 93.28 103.58Q93.11 103.31 92.96 103.02L79.25 75.59L87.37 61.64L104.88 96.67Q107.88 101.25 113 101.25H128Q135.97 101.25 141.61 95.61Q147.25 89.97 147.25 82Q147.25 74.03 141.61 68.39Q135.97 62.75 128 62.75H121.25V49.25H128Q135.56 49.25 140.9 43.9Q146.25 38.56 146.25 31Q146.25 23.44 140.9 18.1Q135.56 12.75 128 12.75H115Q109.8 12.75 106.79 17.48L101.26 27.15L93.64 40.48L82.85 59.37L71.86 78.41L52.85 111.37Q50.9 114.75 47 114.75Z';

/** The symbol alone, drawing itself once on load. Decorative: the header already names the company. */
export function DrawingSymbol({ className }: { className?: string }) {
  return (
    <svg viewBox="1.38 -2 159.37 116.75" className={['symbol-draw', className].filter(Boolean).join(' ')} aria-hidden="true" focusable="false">
      <path className="line" pathLength={1} d={LOOP_FINAL} fill="none" stroke="currentColor" strokeWidth={13.5} strokeLinejoin="round" />
      <path className="fill" d={SYM_D} fill="currentColor" />
    </svg>
  );
}

/**
 * The header lockup on the home page: the symbol's line draws itself, then the filled outline and the
 * word TALOS arrive (the guide's MOTION rule). The word's outlines are read from the supplied SVG at
 * build time, never retyped. Without motion, or with draw={false} (inner pages), it is simply the lockup.
 * Drawn in currentColor, so it is ink on paper and white over the hall.
 */
export function DrawingLockup({ height = 24, draw = true }: { height?: number; draw?: boolean }) {
  const svg = readFileSync(join(process.cwd(), 'public', 'brand', 'abtalos-lockup-white.svg'), 'utf8');
  const paths = Array.from(svg.matchAll(/<path[^>]* d="([^"]+)"/g)).map((m) => m[1]);
  return (
    <svg viewBox={`1.38 -2 ${LOCKUP_W} ${LOCKUP_H}`} height={height} width={Math.round((height * LOCKUP_W) / LOCKUP_H)} className={draw ? 'lockup symbol-draw' : 'lockup'} role="img" aria-label="AB Talos" fill="currentColor" style={{ overflow: 'visible' }}>
      {draw ? <path className="line" pathLength={1} d={LOOP_FINAL} fill="none" stroke="currentColor" strokeWidth={13.5} strokeLinejoin="round" /> : null}
      <path className="fill" d={paths[0]} />
      <g className="word">
        {paths.slice(1).map((d, i) => (
          <path key={i} d={d} fillRule="evenodd" />
        ))}
      </g>
    </svg>
  );
}
