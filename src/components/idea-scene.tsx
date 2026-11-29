'use client';
// The home's opening scene, told once: four ideas, in the words of the people who have them, each
// becoming the thing we built, and each thing AT WORK: the assistant's conversation arrives message
// by message, the robot turns its head to follow the cursor, the device's ring of light comes on, the
// course's cell runs and its chart draws. On a wide screen with motion the scene holds still while the
// page scrolls through it and the who-chips jump to a step. Without motion, on a phone, or on a short
// screen, the four steps simply follow each other, each shown once in its finished state.
// Steps change on an IntersectionObserver over four markers (no scroll handler); per frame only
// opacity changes and one canvas draw happen.
import { useEffect, useRef, type ReactNode } from 'react';
import { drawFrame, loadFrames, type Frames } from '@/components/image-sequence';

type Step = { who: string; idea: string; thing: string; what: string[]; href: string };
type Look = { step: number; count: number; dir: string };
type Props = { steps: Step[]; pictures: ReactNode[][]; look?: Look; title: string; lead: string; see: string; pick: string };

const STAGED = '(min-width: 761px) and (min-height: 620px)';

export function IdeaScene({ steps, pictures, look, title, lead, see, pick }: Props) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const motion = document.documentElement.classList.contains('motion');
    const staged = () => motion && matchMedia(STAGED).matches;
    const texts = Array.from(el.querySelectorAll<HTMLElement>('.step-text'));
    const pics = Array.from(el.querySelectorAll<HTMLElement>('.step-pic'));
    const chips = Array.from(el.querySelectorAll<HTMLButtonElement>('.who .chip'));
    const marks = Array.from(el.querySelectorAll<HTMLElement>('.scene-marks > i'));
    let cur = -1;
    let timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    const play = (i: number) => {
      timers.forEach((t) => window.clearTimeout(t));
      timers = [];
      // the idea arrives word by word (opacity only: no layout while it writes)
      const words = Array.from(texts[i]?.querySelectorAll<HTMLElement>('.typed > span') ?? []);
      words.forEach((w) => w.classList.remove('in'));
      words.forEach((w, k) => later(() => w.classList.add('in'), 150 + k * 70));
      // then the thing does its job, state by state
      const layers = Array.from(pics[i]?.querySelectorAll<HTMLElement>('.layer') ?? []);
      layers.forEach((l, k) => l.classList.toggle('on', k === 0));
      const start = 400 + words.length * 70;
      layers.forEach((l, k) => k > 0 && later(() => l.classList.add('on'), start + k * 950));
    };
    const show = (i: number) => {
      if (i === cur) return;
      const first = cur === -1;
      cur = i;
      texts.forEach((t, k) => t.classList.toggle('on', k === i));
      pics.forEach((p, k) => p.classList.toggle('on', k === i));
      chips.forEach((c, k) => c.setAttribute('aria-pressed', String(k === i)));
      if (staged() && !first) play(i);
    };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && show(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    marks.forEach((m) => io.observe(m));
    const jump = (i: number) => {
      const m = marks[i];
      if (!m) return;
      const r = m.getBoundingClientRect();
      const top = window.scrollY + r.top + r.height / 2 - window.innerHeight / 2;
      const lenis = (window as Window & { __lenis?: { scrollTo(y: number): void } }).__lenis;
      if (lenis) lenis.scrollTo(top);
      else window.scrollTo({ top, behavior: 'smooth' });
    };
    const onChip = (e: Event) => jump(Number((e.currentTarget as HTMLElement).dataset.i));
    chips.forEach((c) => c.addEventListener('click', onChip));
    if (staged()) el.dataset.live = 'true';
    show(0);
    if (staged()) play(0);

    // the robot follows the cursor: a pre-rendered head turn, one canvas draw per pointer frame
    let frames: Frames | null = null;
    let raf = 0;
    let want = 0.5;
    let have = 0.5;
    const canvas = look ? pics[look.step]?.querySelector<HTMLCanvasElement>('canvas') : null;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const draw = () => {
      raf = 0;
      if (!frames || !canvas || !look) return;
      have += (want - have) * 0.18;
      drawFrame(canvas, frames.at(Math.round(have * (look.count - 1))));
      if (Math.abs(want - have) > 0.004) raf = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      if (cur !== look?.step) return;
      want = Math.min(1, Math.max(0, e.clientX / window.innerWidth));
      if (!raf) raf = requestAnimationFrame(draw);
    };
    if (look && canvas && motion && fine) {
      const startLook = () => {
        if (frames) return;
        frames = loadFrames({
          count: look.count,
          url: (n) => `${look.dir}/f${String(n).padStart(3, '0')}.webp`,
          priority: [Math.floor(look.count / 2)],
          loop: false,
          onFirst: () => {
            canvas.dataset.ready = 'true';
            draw();
          },
        });
      };
      const idle = window.setTimeout(startLook, 1800);
      timers.push(idle);
      window.addEventListener('pointermove', onMove, { passive: true });
    }
    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      chips.forEach((c) => c.removeEventListener('click', onChip));
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
      frames?.stop();
    };
  }, [steps, look]);

  return (
    <section ref={root} className="scene" aria-labelledby="scene-title" style={{ ['--n' as string]: steps.length }}>
      <div className="scene-marks" aria-hidden="true">
        {steps.map((s, i) => (
          <i key={s.who} data-i={i} />
        ))}
      </div>
      <div className="scene-in wrap">
        <header className="scene-head">
          <h1 id="scene-title">{title}</h1>
          <p>{lead}</p>
        </header>
        <div className="who" role="group" aria-label={pick}>
          {steps.map((s, i) => (
            <button key={s.who} type="button" className="chip" data-i={i} aria-pressed={i === 0}>
              {s.who}
            </button>
          ))}
        </div>
        {steps.map((s, i) => (
          <div key={s.who} className="step">
            <div className={`step-pic${i === 0 ? ' on' : ''}`}>
              {pictures[i].map((p, k) => (
                <div key={k} className={`layer${k === pictures[i].length - 1 ? ' final' : ''}`}>
                  {p}
                </div>
              ))}
              {look?.step === i ? <canvas aria-hidden="true" /> : null}
            </div>
            <div className={`step-text${i === 0 ? ' on' : ''}`}>
              <span className="k">
                0{i + 1} · {s.who}
              </span>
              <p className="say">
                <span className="q" aria-hidden="true">
                  «
                </span>
                <span className="typed">
                  {s.idea.split(' ').map((w, k) => (
                    <span key={k}>{w} </span>
                  ))}
                </span>
                <span className="q" aria-hidden="true">
                  »
                </span>
              </p>
              <h2 className="step-thing">{s.thing}</h2>
              <ol className="spec">
                {s.what.map((w, k) => (
                  <li key={w}>
                    <i>0{k + 1}</i>
                    {w}
                  </li>
                ))}
              </ol>
              <a className="link" href={s.href}>
                {see} <span className="arrow">→</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
