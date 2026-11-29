'use client';
// Drawing to real: two pictures of the arm from one camera, a line drawing over the photograph, and a
// divider that follows the pointer (or the finger, or the arrow keys). Until someone touches it, it
// breathes from side to side so it reads as something to move. Only works while it is on screen.
import { useEffect, useRef, type ReactNode } from 'react';

export function Wipe({ real, drawing, realLabel, drawLabel, label }: { real: ReactNode; drawing: ReactNode; realLabel: string; drawLabel: string; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const moving = document.documentElement.classList.contains('motion');
    let x = 0.5;
    let to = 0.5;
    let touched = false;
    let visible = false;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const set = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      to = Math.max(0.04, Math.min(0.96, (e.clientX - r.left) / r.width));
      touched = true;
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      to = Math.max(0.04, Math.min(0.96, to + (e.key === 'ArrowLeft' ? -0.08 : 0.08)));
      touched = true;
      e.preventDefault();
    };
    el.addEventListener('pointermove', set);
    el.addEventListener('pointerdown', set);
    el.addEventListener('keydown', key);
    const tick = (now: number) => {
      if (visible) {
        if (!touched && moving) to = 0.5 + 0.22 * Math.sin(now / 1900);
        x += (to - x) * (moving ? 0.14 : 1);
        el.style.setProperty('--x', (x * 100).toFixed(2) + '%');
        el.setAttribute('aria-valuenow', String(Math.round(x * 100)));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener('pointermove', set);
      el.removeEventListener('pointerdown', set);
      el.removeEventListener('keydown', key);
    };
  }, []);
  return (
    <div className="plate wipe" ref={box} role="slider" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={50}>
      {real}
      <div className="wipe-ink">{drawing}</div>
      <span className="wipe-bar" aria-hidden="true" />
      <span className="wipe-tag" data-side="left" aria-hidden="true">
        {realLabel}
      </span>
      <span className="wipe-tag" data-side="right" aria-hidden="true">
        {drawLabel}
      </span>
    </div>
  );
}
