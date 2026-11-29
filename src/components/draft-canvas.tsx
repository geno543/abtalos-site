'use client';
// The last station of every page: an empty plinth in the hall. What the visitor writes in the composer
// (#idea-box) drafts a frame of light over it, edge by edge; until they write, it rests half drawn and
// breathes. Frames only start loading when the section is near.
import { useEffect, useRef } from 'react';
import { frames } from '@/components/frames';

export function DraftCanvas({ count }: { count: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = canvas.current;
    const sec = cv?.closest('section');
    if (!cv || !sec || !count || !document.documentElement.classList.contains('motion')) return;
    let film: ReturnType<typeof frames> | null = null;
    let seen = false;
    let d = 0;
    let raf = 0;
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || film) return;
        film = frames(cv, '/seq/draft', count, { zoom: 1.32, shift: 0.15, y: 0.5, tall: 0.5, tallZoom: 1.3, ty: 0.55 });
        const f = film;
        f.ready.then((ok) => {
          if (!ok) return;
          f.draw(0.46); // drawn once while still off screen, so arriving costs nothing
          sec.setAttribute('data-film', 'on');
        });
      },
      { rootMargin: '300% 0px' },
    );
    near.observe(sec);
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.3 });
    io.observe(sec);
    const tick = (now: number) => {
      if (film && seen) {
        const box = document.getElementById('idea-box') as HTMLTextAreaElement | null;
        const typed = Math.min(1, (box?.value.length ?? 0) / 30);
        const to = typed > 0 ? 0.46 + 0.54 * typed : 0.46 + 0.05 * Math.sin(now / 1500);
        d += (to - d) * 0.07;
        film.draw(d);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      near.disconnect();
      io.disconnect();
      film?.stop();
    };
  }, [count]);
  return <canvas ref={canvas} aria-hidden="true" />;
}
