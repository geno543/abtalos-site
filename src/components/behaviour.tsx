'use client';
// The page's quiet behaviour, in one place:
// - the header turns solid once the page has scrolled (an observer on a marker, not a scroll handler);
// - what starts below the screen reveals as it arrives (moving page only).
import { useEffect } from 'react';

export function Behaviour() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>('.site-header');
    const mark = document.createElement('div');
    mark.setAttribute('aria-hidden', 'true');
    mark.style.cssText = 'position:absolute;top:24px;inset-inline-start:0;width:1px;height:1px;pointer-events:none';
    document.body.prepend(mark);
    const solid = new IntersectionObserver(([e]) => {
      if (header) header.dataset.solid = e.isIntersecting ? 'false' : 'true';
    });
    solid.observe(mark);
    // the bar is white while a dark section (the hall, the last station) is under it, ink on paper
    const under = new Set<Element>();
    const tone = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? under.add(e.target) : under.delete(e.target)));
        if (header) header.dataset.tone = under.size ? 'dark' : 'paper';
      },
      { rootMargin: '0px 0px -94% 0px' },
    );
    document.querySelectorAll('.dark').forEach((el) => tone.observe(el));
    const cleanups: (() => void)[] = [() => solid.disconnect(), () => tone.disconnect(), () => mark.remove()];
    if (document.documentElement.classList.contains('motion')) {
      // Reveal on arrival: headings wipe in, rows and pictures rise, a little after each other. Only
      // what starts below the screen is prepared, so nothing already visible ever blinks.
      const sel = 'main h2, main .lead, .spec li, .rows > div, .tracks li, .sol-row, .steps li, .faq details, .views figure, .list li, .plate, .symbol-pic, .head-pic';
      const targets = Array.from(document.querySelectorAll<HTMLElement>(sel)).filter((el) => !el.closest('.hall, .seq') && el.getBoundingClientRect().top > window.innerHeight * 0.9);
      const seen = new Map<Element, number>();
      targets.forEach((el) => {
        const p = el.parentElement!;
        const i = seen.get(p) ?? 0;
        seen.set(p, i + 1);
        el.style.setProperty('--i', String(Math.min(i, 7)));
        el.dataset.rv = el.tagName === 'H2' ? 'mask' : el.classList.contains('plate') ? 'open' : 'rise';
      });
      const rise = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              rise.unobserve(e.target);
            }
          }),
        { rootMargin: '0px 0px -8% 0px' },
      );
      targets.forEach((el) => rise.observe(el));
      cleanups.push(() => rise.disconnect());
    }
    return () => cleanups.forEach((c) => c());
  }, []);
  return null;
}
