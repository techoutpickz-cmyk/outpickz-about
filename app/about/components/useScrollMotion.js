'use client';

import { useEffect } from 'react';

// Motion follows scroll position in both directions. Only one frame loop is
// scheduled when scrolling or settling; no ticker runs when the page is idle.
const groups = [
  { selector: '.op-story-visual', direction: 'left' },
  { selector: '.op-story > div:last-child', direction: 'right' },
  { selector: '.offer-selector', direction: 'left' },
  { selector: '.offer-panels', direction: 'right' },
  { selector: '.bento-feature', direction: 'left' },
  { selector: '.bento-quality', direction: 'right' },
  { selector: '.bento-india', direction: 'right', delay: 24 },
  { selector: '.op-container > section:not(.op-story):not(.offer-feature):not(.about-bento) > h2', direction: 'up' },
  { selector: '.op-categories > a', direction: 'up', stagger: true, scale: true },
  { selector: '.op-founder > div', direction: 'up', stagger: true },
  { selector: '.op-benefits > article', direction: 'up', stagger: true, scale: true },
  { selector: '.op-journal > article', direction: 'up', stagger: true, scale: true },
  { selector: '.op-steps > article', direction: 'up', stagger: true, scale: true },
  { selector: '.op-future > div:first-child', direction: 'left' },
  { selector: '.op-future > .op-photo', direction: 'right' },
  { selector: '.op-commit', direction: 'up' },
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
      const start = viewport * .98;
      const end = viewport * .48;
      const range = Math.max(120, start - end);
      const stagger = mobile ? t.delay * .6 : t.delay;
      // Ensure that the last section reaches its full visible state at the
      // bottom of short pages.
      if (pageBottom > 0 && window.scrollY >= pageBottom - 3 && top < viewport) return 1;
      return clamp((start - top - stagger) / range);
    }

    function paint(t, progress) {
      const left = 1 - progress;
      const horizontal = mobile ? 17 : 32;
      const vertical = mobile ? 22 : 36;
      const x = t.direction === 'left' ? -horizontal * left : t.direction === 'right' ? horizontal * left : 0;
      const y = t.direction === 'up' ? vertical * left : 0;
      t.node.style.setProperty('--op-motion-opacity', (.15 + .85 * progress).toFixed(3));
      t.node.style.setProperty('--op-motion-x', x.toFixed(2) + 'px');
      t.node.style.setProperty('--op-motion-y', y.toFixed(2) + 'px');
      t.node.style.setProperty('--op-motion-scale', (t.scale ? .92 + .08 * progress : 1).toFixed(4));
    }

    function tick(now) {
      frame = 0;
      if (!active) return;
      const dt = previousTime ? Math.min(40, now - previousTime) : 16.7;
      previousTime = now;
      // Exponential interpolation is refresh-rate independent, with a
      // soft, smooth catch-up to scroll progress.
      const blend = 1 - Math.exp(-dt / 105);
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
            node, direction: group.direction, scale: !!group.scale,
            delay: (group.delay || 0) + (group.stagger ? (i % 4) * 20 : 0),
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
