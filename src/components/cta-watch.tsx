'use client';
// One call to action per screen across a whole site: the page's own doors (data-cta-main: the hero's
// buttons, the closing block) and the followers that are always around (data-cta-follow: the
// header's action, a phone's bottom bar). While any main door is on screen, <html data-cta-main="on">
// and globals.css fades the followers out. Every one of them also carries data-cta, so snap.mjs
// counts what is really visible. No rootMargin: any margin lets a main door show while a follower
// still does (the law-firm test's race).
import { useEffect } from 'react';

export function CtaWatch() {
  useEffect(() => {
    const mains = document.querySelectorAll('[data-cta-main]');
    if (!mains.length) return;
    const onScreen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target));
      document.documentElement.dataset.ctaMain = onScreen.size ? 'on' : 'off';
    });
    mains.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
