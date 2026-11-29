'use client';
// The page's quiet behaviour, in one place:
// - the header turns solid once the page has scrolled (an observer on a marker, not a scroll handler);
// - `.rise` elements fade up when they reach the screen (moving page only).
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
    const cleanups: (() => void)[] = [() => solid.disconnect(), () => mark.remove()];
    if (document.documentElement.classList.contains('motion')) {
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
      document.querySelectorAll('.rise').forEach((el) => rise.observe(el));
      cleanups.push(() => rise.disconnect());
    }
    return () => cleanups.forEach((c) => c());
  }, []);
  return null;
}
