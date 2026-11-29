'use client';
// Smooth wheel scrolling on desktops (Lenis), and the header stepping aside while reading down and
// returning on the way up. Only with motion and a fine pointer: phones keep their native scroll.
import { useEffect } from 'react';
import Lenis from 'lenis';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function Smooth() {
  useEffect(() => {
    if (!document.documentElement.classList.contains('motion')) return;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const lenis = new Lenis({ lerp: 0.11, anchors: true });
    window.__lenis = lenis;
    const header = document.querySelector<HTMLElement>('.site-header');
    lenis.on('scroll', ({ scroll, direction }: { scroll: number; direction: number }) => {
      if (header) header.dataset.hide = direction === 1 && scroll > 480 ? 'true' : 'false';
    });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);
  return null;
}
