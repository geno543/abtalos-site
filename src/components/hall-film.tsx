'use client';
// The home's opening: the hall, one film scrubbed by scroll. The section is tall and its stage sticks.
// The lights strike on by themselves when the page opens; from there the scroll drives the film:
// the planned path draws itself (software), the arm comes down part by part (hardware), then it traces
// the path in light (one team). The headline's three words light with their beats, a caption names
// the beat, and a hairline shows how far the film has run. Per frame: one canvas draw and one transform.
// Without motion the poster (the film's last frame) stays and nothing is pinned.
import { useEffect, useRef, type ReactNode } from 'react';
import { frames, seqDir } from '@/components/frames';

type Beat = { k: string; p: string };
type Props = { words: string[]; sub: string; beats: Beat[]; count: number; poster: ReactNode; cta?: ReactNode };

const INTRO = 0.13; // the film up to here plays on load: the bars strike on
const STARTS = [0, 0.19, 0.36, 0.7]; // where each beat begins, as a fraction of the film

export function HallFilm({ words, sub, beats, count, poster, cta }: Props) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const sec = section.current;
    const cv = canvas.current;
    if (!sec || !cv || !count || !document.documentElement.classList.contains('motion')) return;
    const h1 = sec.querySelector<HTMLElement>('h1')!;
    const spans = Array.from(h1.children) as HTMLElement[];
    const n = sec.querySelector<HTMLElement>('[data-beat-n]')!;
    const k = sec.querySelector<HTMLElement>('[data-beat-k]')!;
    const p = sec.querySelector<HTMLElement>('[data-beat-p]')!;
    const track = sec.querySelector<HTMLElement>('[data-track]')!;
    const film = frames(cv, seqDir('/seq/hall'), count, { tall: 0.6 });
    film.ready.then((ok) => ok && sec.setAttribute('data-film', 'on'));
    let beat = -1;
    const setBeat = (t: number) => {
      let b = 0;
      STARTS.forEach((v, i) => {
        if (t >= v) b = i;
      });
      const done = t > 0.985;
      h1.classList.toggle('run', b > 0 && !done);
      if (b === beat) return;
      beat = b;
      n.textContent = '0' + b;
      k.textContent = beats[b].k;
      p.textContent = beats[b].p;
      spans.forEach((w, i) => w.classList.toggle('on', i === b - 1));
    };
    let cur = 0;
    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(sec);
    const t0 = performance.now();
    const tick = (now: number) => {
      if (visible) {
        const r = sec.getBoundingClientRect();
        const span = sec.offsetHeight - window.innerHeight;
        const prog = Math.max(0, Math.min(1, -r.top / span));
        const intro = Math.min(1, Math.max(0, (now - t0 - 500) / 2200));
        const want = prog > 0.002 ? INTRO + (1 - INTRO) * prog : INTRO * intro;
        cur += (want - cur) * 0.12;
        if (Math.abs(want - cur) < 0.0004) cur = want;
        film.draw(cur);
        setBeat(cur);
        track.style.transform = `scaleX(${cur.toFixed(4)})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      film.stop();
    };
  }, [beats, count]);
  return (
    <section className="hall dark" ref={section}>
      <div className="hall-stage">
        <div className="hall-poster">{poster}</div>
        <canvas ref={canvas} aria-hidden="true" />
        <div className="hall-hud">
          <div className="wrap">
            <div>
              <h1>
                {words.map((w, i) => (
                  <span key={w}>
                    {w}
                    {i < words.length - 1 ? ' ' : ''}
                  </span>
                ))}
              </h1>
              <p className="hall-sub">{sub}</p>
              {cta}
            </div>
            <div className="hall-beat" aria-hidden="true">
              <span className="lab">
                <b data-beat-n>00</b>
                <em data-beat-k>{beats[0].k}</em>
              </span>
              <p data-beat-p>{beats[0].p}</p>
            </div>
            <div className="hall-track" aria-hidden="true">
              <b data-track />
              {STARTS.slice(1).map((s) => (
                <i key={s} style={{ insetInlineStart: `${s * 100}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
