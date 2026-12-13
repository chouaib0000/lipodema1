'use client';

import { useEffect } from 'react';
import { usePath } from './usePath';

/**
 * All scroll motion of the site (GSAP + ScrollTrigger + SplitText).
 * - The HTML is complete and visible without JavaScript: Google and AI crawlers read everything.
 * - Nothing already on screen is ever hidden, so the first paint (LCP) is never delayed.
 * - GSAP is a separate chunk, requested once the page is loaded and the phone is idle.
 * - Elements stay readable by screen readers (opacity, never visibility).
 * - Disabled for visitors who ask for reduced motion.
 *
 * Hooks in the markup: [data-hero-photo], [data-arch], [data-unveil], [data-steps-line], [data-wal].
 */
const REVEAL = [
  'main section ol > li:not([data-wal-step])',
  'main section ul.grid > li',
  'main dl > div',
  'main figure',
  'main details',
  'main aside',
  'main table',
].join(',');

/** Distance (SVG units) that hides the cannula outside the drawing. */
const TRAVEL = 440;

export default function GsapReveal() {
  const path = usePath();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let cleanup = () => {};

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('gsap/SplitText')]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);

      const ctx = gsap.context(() => {
        const all = (s: string) => gsap.utils.toArray<HTMLElement>(s);
        const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight;

        // Hero: the arch draws itself around the portrait, which then drifts slower than the page
        if (document.querySelector('[data-hero-photo]')) {
          gsap.fromTo('[data-arch]', { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' });
          gsap.to('[data-hero-photo] img', { yPercent: 5, scale: 1.1, ease: 'none', scrollTrigger: { trigger: '[data-hero-photo]', start: 'top 20%', end: 'bottom top', scrub: true } });
        }

        // Section titles rise line by line (left alone in Arabic: letters join across spans)
        const titles = all('main section h2').filter((el) => below(el) && !el.closest('[dir="rtl"]'));
        gsap.set(titles, { opacity: 0 });
        titles.forEach((el) =>
          ScrollTrigger.create({
            trigger: el,
            start: 'top 90%',
            once: true,
            onEnter: () => {
              const split = SplitText.create(el, { type: 'lines', mask: 'lines' });
              gsap.set(el, { opacity: 1 });
              gsap.from(split.lines, { yPercent: 105, duration: 0.9, ease: 'power4.out', stagger: 0.09, onComplete: () => split.revert() });
            },
          }),
        );

        // Lists, cards, tables: one soft rise per group (a block inside another moves with it)
        const found = all(REVEAL).filter((el) => below(el) && !el.closest('[data-wal]'));
        const blocks = found.filter((el) => !found.some((o) => o !== el && o.contains(el)));
        gsap.set(blocks, { opacity: 0, y: 26 });
        ScrollTrigger.batch(blocks, {
          start: 'top 92%',
          once: true,
          onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', stagger: 0.07, overwrite: true, clearProps: 'transform' }),
        });

        all('.eyebrow-rule').filter(below).forEach((el) => {
          gsap.from(el, { scaleX: 0, transformOrigin: 'left center', duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
        });

        // Large photos open like a shutter
        all('[data-unveil]').filter(below).forEach((el) => {
          gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
        });

        // Patient journey: the line fills as the visitor reads
        all('[data-steps-line]').forEach((el) => {
          gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 35%', scrub: 0.4 } });
        });

        // WAL: the drawing follows the three steps
        all('[data-wal]').forEach((scene) => {
          const q = gsap.utils.selector(scene);
          const other = q('[data-wal-fat="other"]');
          const passed = q('[data-wal-fat="passed"]');
          const ahead = q('[data-wal-fat="ahead"]');
          gsap.set(passed, { opacity: 1 });
          gsap.to(q('[data-wal-jet] path'), { strokeDashoffset: -28, duration: 0.5, ease: 'none', repeat: -1 });

          gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: q('ol')[0], start: 'top 60%', end: 'bottom 75%', scrub: 0.5 } })
            // 1. infiltration
            .from(q('[data-wal-fluid]'), { opacity: 0, duration: 1 }, 0)
            .from(q('[data-wal-drop]'), { opacity: 0, y: -26, duration: 0.5, stagger: { amount: 0.5 } }, 0)
            .to(other, { scale: 0.9, transformOrigin: '50% 50%', duration: 0.8 }, 0.2)
            // 2. the micro-cannula slides between the lymphatic vessels, the jet loosens the fat
            .from(q('[data-wal-cannula]'), { x: -TRAVEL, duration: 0.9 }, 1)
            .to(passed, { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.2, stagger: 0.13 }, 1.1)
            .from(q('[data-wal-jet]'), { opacity: 0, duration: 0.15 }, 1.75)
            .to(ahead, { y: (i: number) => (i % 2 ? 9 : -9), x: 7, rotation: 20, transformOrigin: '50% 50%', duration: 0.5 }, 1.75)
            // 3. aspiration
            .to(ahead, { x: (_: number, el: Element) => Number((el as SVGElement).dataset.dx), y: 0, scale: 0.15, duration: 0.45, stagger: 0.11 }, 2.3)
            .to(ahead, { opacity: 0, duration: 0.08, stagger: 0.11 }, 2.68)
            .to(q('[data-wal-lymph]'), { attr: { 'stroke-width': 9 }, duration: 0.5 }, 2.4);

          q('[data-wal-step]').forEach((s: Element) =>
            gsap.fromTo(s, { opacity: 0.5 }, { opacity: 1, duration: 0.3, scrollTrigger: { trigger: s, start: 'top 62%', end: 'bottom 40%', toggleActions: 'play reverse play reverse' } }),
          );
        });
      });

      const showAll = () => ctx.revert();
      window.addEventListener('beforeprint', showAll, { once: true });
      cleanup = () => {
        window.removeEventListener('beforeprint', showAll);
        ctx.revert();
      };
    };

    // Safari has no requestIdleCallback
    const idle = () => {
      if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(() => void start(), { timeout: 1500 });
      else setTimeout(start, 200);
    };
    if (document.readyState === 'complete') idle();
    else window.addEventListener('load', idle, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener('load', idle);
      cleanup();
    };
  }, [path]);

  return null;
}
