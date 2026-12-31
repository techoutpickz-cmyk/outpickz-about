'use client';

import { useEffect } from 'react';

// Motion follows scroll position in both directions. Only one frame loop is
// scheduled when scrolling or settling; no ticker runs when the page is idle.
const groups = [
  { selector: '.op-story-visual', direction: 'left' },
  { selector: '.op-story-copy > h2, .op-story-copy > p', direction: 'up', readable: true, stagger: true },
  { selector: '.offer-selector', direction: 'up', readable: true },
  { selector: '.offer-panels', direction: 'up', readable: true },
  { selector: '.bento-feature > .bento-media', direction: 'left' },
  { selector: '.bento-quality > .bento-media', direction: 'right' },
  { selector: '.bento-india > .bento-media', direction: 'right', delay: 24 },
  { selector: '.bento-copy > h2, .bento-copy > h3, .bento-copy > p, .bento-copy > ul', direction: 'up', readable: true, stagger: true },
  { selector: '.op-container > section:not(.op-story):not(.offer-feature):not(.about-bento) > h2', direction: 'up', readable: true },
  { selector: '.op-brand-copy > span, .op-brand-copy > h2, .op-brand-copy > p, .op-brand-copy > a', direction: 'up', stagger: true, readable: true },
  { selector: '.op-logo-meanings > div', direction: 'up', stagger: true, readable: true },
  { selector: '.op-brand-story > .op-brand-mark', direction: 'up' },
  { selector: '.op-purpose > article > div:first-child > h2, .op-purpose > article > div:first-child > p', direction: 'up', stagger: true, readable: true },
  { selector: '.op-purpose > article > .op-photo', direction: 'up', stagger: true },
  { selector: '.op-journey-copy > h2, .op-journey-copy > p, .op-journey-copy > span', direction: 'up', readable: true, stagger: true },
  { selector: '.op-journey-steps > article', direction: 'up', stagger: true, readable: true },
  { selector: '.op-category-grid > .op-category-intro, .op-category-grid > .op-category-tile', direction: 'up', stagger: true, scale: true, category: true },
  { selector: '.op-founder-note > div:first-child > h2, .op-founder-note > div:first-child > h3, .op-founder-note > div:first-child > strong, .op-founder-note > div:first-child > p', direction: 'up', readable: true, stagger: true },
  { selector: '.op-founder-note > .op-photo', direction: 'up' },
  { selector: '.op-benefits > article', direction: 'up', stagger: true, scale: true, readable: true },
  { selector: '.op-journal > article > .op-journal-image', direction: 'up', stagger: true, scale: true },
  { selector: '.op-journal > article > div:last-child', direction: 'up', stagger: true, readable: true },
  { selector: '.op-how-intro > h2, .op-how-intro > p, .op-how-intro > a', direction: 'up', readable: true, stagger: true },
  { selector: '.op-how-step', direction: 'up', stagger: true, readable: true },
  { selector: '.op-future > div:first-child > h2, .op-future > div:first-child > p, .op-future > div:first-child > a', direction: 'up', readable: true, stagger: true },
  { selector: '.op-future > .op-photo', direction: 'right' },
  { selector: '.op-commit > div > h3, .op-commit > div > p, .op-commit > a', direction: 'up', readable: true, stagger: true },
];

const clamp = value => Math.max(0, Math.min(1, value));

function layoutTop(node) {
  let top = 0;
  for (let el = node; el; el = el.offsetParent) top += el.offsetTop;
  return top;
}

export default function useScrollMotion(pageRef) {
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let targets = [];
    let frame = 0;
    let previousTime = 0;
    let resizeObserver;
    let active = false;
    let viewport = window.innerHeight;
    let pageBottom = 0;
    let mobile = false;

    function measure() {
      viewport = window.innerHeight;
      mobile = window.innerWidth <= 767;
      pageBottom = Math.max(0, document.documentElement.scrollHeight - viewport);
      targets.forEach(t => { t.top = layoutTop(t.node); });
    }

    function wanted(t) {
      // Unlike a once-only IntersectionObserver reveal, this tracks the
      // entering element's progress and naturally reverses on scrolling back.
      const top = t.top - window.scrollY;
      // Text becomes readable before it enters the visible reading area.
      // Retain the original scroll range for photography and visual elements.
      const start = viewport * (t.category ? 1.06 : t.readable ? 1.04 : .98);
      const end = viewport * (t.category ? .66 : t.readable ? .77 : .48);
      const range = Math.max(120, start - end);
      const stagger = (mobile ? t.delay * .45 : t.delay) * (t.readable ? .65 : 1);
      // Ensure that the last section reaches its full visible state at the
      // bottom of short pages.
      if (pageBottom > 0 && window.scrollY >= pageBottom - 3 && top < viewport) return 1;
      return clamp((start - top - stagger) / range);
    }

    function paint(t, progress) {
      const eased = (t.readable || t.category) ? 1 - Math.pow(1 - progress, 2) : progress;
      const left = 1 - eased;
      const horizontal = t.readable ? (mobile ? 7 : 16) : (mobile ? 17 : 32);
      const vertical = t.readable ? (mobile ? 16 : 30) : t.category ? (mobile ? 20 : 34) : (mobile ? 22 : 36);
      const x = t.direction === 'left' ? -horizontal * left : t.direction === 'right' ? horizontal * left : 0;
      const y = t.direction === 'up' ? vertical * left : 0;
      const floor = t.readable ? .42 : t.category ? .24 : .15;
      t.node.style.setProperty('--op-motion-opacity', (floor + (1 - floor) * eased).toFixed(3));
      t.node.style.setProperty('--op-motion-x', x.toFixed(2) + 'px');
      t.node.style.setProperty('--op-motion-y', y.toFixed(2) + 'px');
      t.node.style.setProperty('--op-motion-scale', (t.scale ? (t.readable ? .98 + .02 * eased : t.category ? .95 + .05 * eased : .92 + .08 * progress) : 1).toFixed(4));
    }

    function tick(now) {
      frame = 0;
      if (!active) return;
      const dt = previousTime ? Math.min(40, now - previousTime) : 16.7;
      previousTime = now;
      // Exponential interpolation is refresh-rate independent, with a
      // soft, smooth catch-up to scroll progress.
      const blend = 1 - Math.exp(-dt / 125);
      let unsettled = false;
      for (const t of targets) {
        const next = wanted(t);
        const diff = next - t.progress;
        if (Math.abs(diff) > .001) {
          t.progress += diff * blend;
          if (Math.abs(next - t.progress) <= .001) t.progress = next;
          else unsettled = true;
          paint(t, t.progress);
        }
      }
      if (unsettled) frame = requestAnimationFrame(tick);
      else previousTime = 0;
    }

    function schedule() {
      if (active && !frame) frame = requestAnimationFrame(tick);
    }
    function onResize() {
      if (!active) return;
      measure();
      schedule();
    }

    function stop() {
      active = false;
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onResize);
      resizeObserver?.disconnect();
      page.classList.remove('op-scroll-motion-ready');
      for (const t of targets) {
        t.node.classList.remove('op-scroll-unit');
        ['--op-motion-opacity','--op-motion-x','--op-motion-y','--op-motion-scale'].forEach(name => t.node.style.removeProperty(name));
      }
      targets = [];
    }

    function start() {
      if (active || reduced.matches) return;
      const seen = new Set();
      targets = groups.flatMap(group =>
        Array.from(page.querySelectorAll(group.selector)).flatMap((node, i) => {
          if (seen.has(node)) return [];
          seen.add(node);
          return [{
            node, direction: group.direction, scale: !!group.scale, readable: !!group.readable, category: !!group.category,
            delay: (group.delay || 0) + (group.stagger ? (i % 4) * (group.category ? 28 : 20) : 0),
            top: 0, progress: 1,
          }];
        })
      );
      measure();
      active = true;
      // Initialize before turning the CSS on, so hydrated content has no
      // sudden visible-to-hidden class transition.
      targets.forEach(t => {
        t.progress = wanted(t);
        paint(t, t.progress);
        t.node.classList.add('op-scroll-unit');
      });
      page.classList.add('op-scroll-motion-ready');
      window.addEventListener('scroll', schedule, { passive:true });
      window.addEventListener('resize', onResize, { passive:true });
      window.addEventListener('load', onResize);
      if ('ResizeObserver' in window) {
        resizeObserver = new ResizeObserver(onResize);
        resizeObserver.observe(page);
      }
      document.fonts?.ready.then(() => { if (active) onResize(); });
    }
    const onPreferenceChange = () => reduced.matches ? stop() : start();
    start();
    if (reduced.addEventListener) reduced.addEventListener('change', onPreferenceChange);
    else reduced.addListener?.(onPreferenceChange);
    return () => {
      stop();
      if (reduced.removeEventListener) reduced.removeEventListener('change', onPreferenceChange);
      else reduced.removeListener?.(onPreferenceChange);
    };
  }, [pageRef]);
}
