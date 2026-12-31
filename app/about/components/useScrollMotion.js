"use client";

import { useEffect } from "react";

const groups = [
  { selector: ".offer-selector", direction: "up", readable: true },
  {
    selector:
      ".op-container > section:not(.op-story):not(.offer-feature):not(.about-bento) > h2",
    direction: "up",
    readable: true,
  },
  {
    selector:
      ".op-brand-copy > span, .op-brand-copy > h2, .op-brand-copy > p, .op-brand-copy > a",
    direction: "up",
    stagger: true,
    readable: true,
  },
  {
    selector: ".op-logo-meanings > div",
    direction: "up",
    stagger: true,
    readable: true,
  },
  {
    selector:
      ".op-journey-copy > h2, .op-journey-copy > p, .op-journey-copy > span",
    direction: "up",
    readable: true,
    stagger: true,
  },
  {
    selector: ".op-journey-steps > article",
    direction: "up",
    stagger: true,
    readable: true,
  },
  {
    selector: ".op-benefits > article",
    direction: "up",
    stagger: true,
    scale: true,
    readable: true,
  },
  {
    selector: ".op-journal > article > div:last-child",
    direction: "up",
    stagger: true,
    readable: true,
  },
  {
    selector: ".op-how-intro > h2, .op-how-intro > p, .op-how-intro > a",
    direction: "up",
    readable: true,
    stagger: true,
  },
  { selector: ".op-how-step", direction: "up", stagger: true, readable: true },
  {
    selector:
      ".op-future > div:first-child > h2, .op-future > div:first-child > p, .op-future > div:first-child > a",
    direction: "up",
    readable: true,
    stagger: true,
  },
  {
    selector: ".op-commit > div > h3, .op-commit > div > p, .op-commit > a",
    direction: "up",
    readable: true,
    stagger: true,
  },
];

const clamp = (value) => Math.max(0, Math.min(1, value));

function layoutTop(node) {
  let top = 0;

  for (let el = node; el; el = el.offsetParent) {
    top += el.offsetTop;
  }

  return top;
}

/* =========================================
   NEW SECTION ANIMATIONS
========================================= */

const revealGroups = [
  /* ABOUT US - IMAGE ANIMATION */

  {
    selector: ".op-story-visual .op-photo img",
    image: true,
    scale: 1.09,
    opacity: 0.32,
    duration: 1050,
    stagger: 110,
  },

  /* ABOUT US - RIGHT SIDE TEXT */

  {
    selector: ".op-story > div:last-child > h2, .op-story > div:last-child > p",
    x: 38,
    y: 14,
    opacity: 0.18,
    duration: 850,
    stagger: 130,
  },

  /* OUR MISSION */

  {
    selector: ".op-purpose > article:nth-child(1)",
    x: -28,
    y: 26,
    scale: 0.97,
    opacity: 0.3,
    duration: 900,
  },

  /* OUR VISION */

  {
    selector: ".op-purpose > article:nth-child(2)",
    x: 28,
    y: 26,
    scale: 0.97,
    opacity: 0.3,
    duration: 900,
    delay: 150,
  },

  {
    selector: ".op-purpose .op-photo img",
    image: true,
    scale: 1.07,
    opacity: 0.75,
    duration: 1150,
    stagger: 110,
  },

  /* BRAND & JOURNEY */

  {
    selector: ".op-brand-mark img, .op-journey-art img",
    image: true,
    scale: 0.94,
    opacity: 0.35,
    duration: 900,
  },

  /* WHAT WE OFFER */

  {
    selector: ".offer-panel-photo img",
    image: true,
    scale: 1.07,
    opacity: 0.45,
    duration: 1000,
  },

  {
    selector: ".offer-panel-copy > h3, .offer-panel-copy > p",
    y: 20,
    opacity: 0.3,
    duration: 760,
    stagger: 90,
  },

  /* PRODUCT CATEGORIES */

  {
    selector:
      ".op-category-grid > .op-category-intro, .op-category-grid > .op-category-tile",
    y: 24,
    scale: 0.96,
    opacity: 0.3,
    duration: 820,
    stagger: 90,
    staggerLimit: 4,
  },

  /* OUR APPROACH - THREE CARDS */

  {
    selector: ".about-bento > .bento-card",
    y: 42,
    scale: 0.96,
    opacity: 0.28,
    duration: 950,
    stagger: 140,
  },

  {
    selector: ".about-bento .bento-media img",
    image: true,
    scale: 1.08,
    opacity: 0.8,
    duration: 1200,
    stagger: 90,
  },

  /* FOUNDER - TEXT */

  {
    selector:
      ".op-founder-note > div:first-child > h2, .op-founder-note > div:first-child > h3, .op-founder-note > div:first-child > strong, .op-founder-note > div:first-child > p",
    x: -28,
    y: 18,
    opacity: 0.22,
    duration: 850,
    stagger: 100,
  },

  /* FOUNDER - IMAGE */

  {
    selector: ".op-founder-note > .op-photo img",
    image: true,
    scale: 1.09,
    opacity: 0.35,
    duration: 1100,
  },

  /* FUTURE & JOURNAL IMAGES */

  {
    selector: ".op-future > .op-photo img, .op-journal .op-photo img",
    image: true,
    scale: 1.08,
    opacity: 0.32,
    duration: 1050,
    stagger: 90,
    staggerLimit: 3,
  },
];

/* =========================================
   SECTION REVEAL HOOK
========================================= */

function useSectionReveal(pageRef) {
  useEffect(() => {
    const page = pageRef.current;

    if (
      !page ||
      !("IntersectionObserver" in window) ||
      typeof Element.prototype.animate !== "function"
    )
      return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

    let observer = null;
    let resetObserver = null;
    const entries = new Map();
    let alive = true;

    function prepare(item) {
      item.animation?.cancel();

      const { node, group, index } = item;

      const mobile = window.innerWidth <= 767;

      const x = group.image || mobile ? 0 : group.x || 0;

      const y = group.image
        ? 0
        : mobile
          ? Math.max(20, Math.round((group.y || 0) * 0.65))
          : group.y || 0;

      const startScale = group.scale || 1;

      const animation = node.animate(
        [
          {
            opacity: group.opacity ?? 0.25,
            transform: `translate3d(${x}px, ${y}px, 0) scale(${startScale})`,
          },
          {
            opacity: 1,
            transform: "translate3d(0, 0, 0) scale(1)",
          },
        ],
        {
          duration: group.duration || 850,

          delay:
            (group.delay || 0) +
            (group.staggerLimit ? index % group.staggerLimit : index) *
              (group.stagger || 0),

          easing: "cubic-bezier(.22, 1, .36, 1)",

          fill: "both",
        },
      );

      animation.pause();
      animation.currentTime = 0;

      item.animation = animation;
      item.started = false;

      animation.onfinish = () => {
        if (item.animation !== animation) return;

        item.animation = null;
        animation.cancel();
      };
    }

    function stop() {
      observer?.disconnect();
      observer = null;

      resetObserver?.disconnect();
      resetObserver = null;

      for (const item of entries.values()) {
        item.animation?.cancel();
      }

      entries.clear();
    }

    function start() {
      if (!alive || preference.matches || observer) return;

      observer = new IntersectionObserver(
        (changes) => {
          for (const entry of changes) {
            const item = entries.get(entry.target);

            if (!item) continue;

            if (entry.isIntersecting && entry.intersectionRatio >= 0.05) {
              if (!item.started) {
                item.started = true;
                item.animation?.play();
              }
            }
          }
        },
        {
          threshold: [0, 0.05],
        },
      );

      /* Reset animation when outside viewport */

      resetObserver = new IntersectionObserver(
        (changes) => {
          for (const entry of changes) {
            const item = entries.get(entry.target);

            if (item?.started && !entry.isIntersecting) {
              prepare(item);
            }
          }
        },
        {
          rootMargin: "120px 120px 120px 120px",
          threshold: 0,
        },
      );

      for (const group of revealGroups) {
        Array.from(page.querySelectorAll(group.selector)).forEach(
          (node, index) => {
            if (entries.has(node)) return;

            const item = {
              node,
              group,
              index,
              started: false,
              animation: null,
            };

            entries.set(node, item);

            prepare(item);

            observer.observe(node);
            resetObserver.observe(node);
          },
        );
      }
    }

    const onPreferenceChange = () => {
      preference.matches ? stop() : start();
    };

    start();

    if (preference.addEventListener) {
      preference.addEventListener("change", onPreferenceChange);
    } else {
      preference.addListener?.(onPreferenceChange);
    }

    return () => {
      alive = false;

      stop();

      if (preference.removeEventListener) {
        preference.removeEventListener("change", onPreferenceChange);
      } else {
        preference.removeListener?.(onPreferenceChange);
      }
    };
  }, [pageRef]);
}

/* =========================================
   EXISTING SMOOTH SCROLL ANIMATION
========================================= */

export default function useScrollMotion(pageRef) {
  useSectionReveal(pageRef);

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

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

      pageBottom = Math.max(
        0,
        document.documentElement.scrollHeight - viewport,
      );

      targets.forEach((t) => {
        t.top = layoutTop(t.node);
      });
    }

    function wanted(t) {
      const top = t.top - window.scrollY;

      const start = viewport * (t.category ? 1.06 : t.readable ? 1.04 : 0.98);

      const end = viewport * (t.category ? 0.66 : t.readable ? 0.77 : 0.48);

      const range = Math.max(120, start - end);

      const stagger =
        (mobile ? t.delay * 0.45 : t.delay) * (t.readable ? 0.65 : 1);

      if (pageBottom > 0 && window.scrollY >= pageBottom - 3 && top < viewport)
        return 1;

      return clamp((start - top - stagger) / range);
    }

    function paint(t, progress) {
      const eased =
        t.readable || t.category ? 1 - Math.pow(1 - progress, 2) : progress;

      const left = 1 - eased;

      const horizontal = t.readable ? (mobile ? 7 : 16) : mobile ? 17 : 32;

      const vertical = t.readable
        ? mobile
          ? 16
          : 30
        : t.category
          ? mobile
            ? 20
            : 34
          : mobile
            ? 22
            : 36;

      const x =
        t.direction === "left"
          ? -horizontal * left
          : t.direction === "right"
            ? horizontal * left
            : 0;

      const y = t.direction === "up" ? vertical * left : 0;

      const floor = t.readable ? 0.42 : t.category ? 0.24 : 0.15;

      t.node.style.setProperty(
        "--op-motion-opacity",
        (floor + (1 - floor) * eased).toFixed(3),
      );

      t.node.style.setProperty("--op-motion-x", x.toFixed(2) + "px");

      t.node.style.setProperty("--op-motion-y", y.toFixed(2) + "px");

      t.node.style.setProperty(
        "--op-motion-scale",
        (t.scale
          ? t.readable
            ? 0.98 + 0.02 * eased
            : t.category
              ? 0.95 + 0.05 * eased
              : 0.92 + 0.08 * progress
          : 1
        ).toFixed(4),
      );
    }

    function tick(now) {
      frame = 0;

      if (!active) return;

      const dt = previousTime ? Math.min(40, now - previousTime) : 16.7;

      previousTime = now;

      const blend = 1 - Math.exp(-dt / 125);

      let unsettled = false;

      for (const t of targets) {
        const next = wanted(t);

        const diff = next - t.progress;

        if (Math.abs(diff) > 0.001) {
          t.progress += diff * blend;

          if (Math.abs(next - t.progress) <= 0.001) {
            t.progress = next;
          } else {
            unsettled = true;
          }

          paint(t, t.progress);
        }
      }

      if (unsettled) {
        frame = requestAnimationFrame(tick);
      } else {
        previousTime = 0;
      }
    }

    function schedule() {
      if (active && !frame) {
        frame = requestAnimationFrame(tick);
      }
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

      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);

      resizeObserver?.disconnect();

      page.classList.remove("op-scroll-motion-ready");

      for (const t of targets) {
        t.node.classList.remove("op-scroll-unit");

        [
          "--op-motion-opacity",
          "--op-motion-x",
          "--op-motion-y",
          "--op-motion-scale",
        ].forEach((name) => {
          t.node.style.removeProperty(name);
        });
      }

      targets = [];
    }

    function start() {
      if (active || reduced.matches) return;

      const seen = new Set();

      targets = groups.flatMap((group) =>
        Array.from(page.querySelectorAll(group.selector)).flatMap((node, i) => {
          if (seen.has(node)) return [];

          seen.add(node);

          return [
            {
              node,
              direction: group.direction,
              scale: !!group.scale,
              readable: !!group.readable,
              category: !!group.category,

              delay:
                (group.delay || 0) +
                (group.stagger ? (i % 4) * (group.category ? 28 : 20) : 0),

              top: 0,
              progress: 1,
            },
          ];
        }),
      );

      measure();

      active = true;

      targets.forEach((t) => {
        t.progress = wanted(t);

        paint(t, t.progress);

        t.node.classList.add("op-scroll-unit");
      });

      page.classList.add("op-scroll-motion-ready");

      window.addEventListener("scroll", schedule, { passive: true });

      window.addEventListener("resize", onResize, { passive: true });

      window.addEventListener("load", onResize);

      if ("ResizeObserver" in window) {
        resizeObserver = new ResizeObserver(onResize);

        resizeObserver.observe(page);
      }

      document.fonts?.ready.then(() => {
        if (active) onResize();
      });
    }

    const onPreferenceChange = () => {
      reduced.matches ? stop() : start();
    };

    start();

    if (reduced.addEventListener) {
      reduced.addEventListener("change", onPreferenceChange);
    } else {
      reduced.addListener?.(onPreferenceChange);
    }

    return () => {
      stop();

      if (reduced.removeEventListener) {
        reduced.removeEventListener("change", onPreferenceChange);
      } else {
        reduced.removeListener?.(onPreferenceChange);
      }
    };
  }, [pageRef]);
}
