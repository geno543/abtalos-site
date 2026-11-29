'use client';
// A pre-rendered Blender sequence scrubbed by scroll: the section is tall, its stage sticks, and the
// scroll position inside it picks the frame. Frames are decoded once as ImageBitmaps (see
// image-sequence.ts) and only start loading when the section is near. The stage also gets
// data-act = the act whose range holds the progress, so the copy over the picture changes with the
// camera. Per frame only compositor work happens: a canvas draw, opacity and transform. Without
// motion the poster (first frame) stays and every act is shown in the flow instead.
import { useEffect, useRef, type ReactNode } from 'react';
import { drawFrame, frameStride, loadFrames, type Frames } from '@/components/image-sequence';

type Props = {
  id: string;
  count: number;
  dir: string;
  poster: ReactNode;
  acts: number[]; // start of each act, 0..1
  className?: string;
  children: ReactNode;
};

export function Sequence({ id, count, dir, poster, acts, className, children }: Props) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const sec = section.current, st = stage.current, cv = canvas.current;
    if (!sec || !st || !cv || !document.documentElement.classList.contains('motion')) return;
    const url = (i: number) => `${dir}/f${String(i).padStart(3, '0')}.webp`;
    const lighten = st.querySelector<HTMLElement>('[data-fade="light"]');
    const darken = st.querySelector<HTMLElement>('[data-fade="dark"]');
    const bar = st.querySelector<HTMLElement>('.seq-progress');
    let frames: Frames | null = null;
    let lastAct = -1;
    const progress = () => {
      const r = sec.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      return total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    };
    let ticking = false;
    function paint() {
      ticking = false;
      const p = progress();
      if (frames) {
        drawFrame(cv!, frames.at(Math.round(p * (count - 1))));
      }
      let act = 0;
      acts.forEach((a, i) => {
        if (p >= a) act = i;
      });
      if (act !== lastAct) {
        st!.dataset.act = String(act);
        lastAct = act;
      }
      if (lighten) lighten.style.opacity = String(Math.max(0, 1 - p * 3.2));
      if (darken) darken.style.opacity = String(Math.min(1, p * 1.3));
      if (bar) bar.style.transform = `scaleX(${p})`;
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(paint);
      }
    };
    const start = () => {
      if (frames) return;
      frames = loadFrames({
        count,
        url,
        stride: frameStride(),
        priority: [0, 1, 2, Math.round(count / 2), count - 1],
        loop: false,
        onFirst: () => {
          cv!.dataset.ready = 'true';
          paint();
        },
      });
    };
    // load when near, or earlier when the browser is idle after the first screen has settled
    const near = new IntersectionObserver(([e]) => e.isIntersecting && start(), { rootMargin: '150% 0px' });
    near.observe(sec);
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const idleTimer = window.setTimeout(() => (idle ? idle(start, { timeout: 4000 }) : start()), 2500);
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      near.disconnect();
      window.clearTimeout(idleTimer);
      frames?.stop();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [count, dir, acts]);
  return (
    <section id={id} ref={section} className={`seq ${className ?? ''}`}>
      <div ref={stage} className="seq-stage" data-act="0">
        <div className="seq-poster">{poster}</div>
        <canvas ref={canvas} className="seq-canvas" aria-hidden="true" />
        {children}
      </div>
    </section>
  );
}
