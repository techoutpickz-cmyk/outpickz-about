"use client";

import { useEffect } from "react";

const groups = [
  // About Us
  {
    selector: ".op-story .op-story-back, .op-story .op-story-front",
    image: true,
    scale: 1.035,
    duration: 1000,
    stagger: 100,
  },
  {
    selector:
      ".op-story-copy > :is(h2,p,a), .op-story > div:last-child > :is(h2,p)",
    x: 62,
    y: 18,
    duration: 950,
    stagger: 145,
  },

  // Our Brand
  {
    selector: ".op-brand-copy > :is(span,h2,p,a)",
    y: 56,
    stagger: 105,
  },
  {
    selector: ".op-brand-mark img",
    image: true,
    scale: 0.92,
  },
  {
    selector: ".op-logo-meanings > div",
    y: 48,
    stagger: 115,
  },

  // Mission
  {
    selector: ".op-purpose > :is(article,div):nth-child(1)",
    x: -46,
    y: 42,
    scale: 0.97,
    duration: 950,
  },

  // Vision
  {
    selector: ".op-purpose > :is(article,div):nth-child(2)",
    x: 46,
    y: 42,
    scale: 0.97,
    duration: 950,
    delay: 150,
  },

  // Our Journey
  {
    selector: ".op-journey-art img",
    image: true,
    scale: 0.92,
  },
  {
    selector: ".op-journey-copy > :is(span,h2,p)",
    y: 56,
    stagger: 100,
  },
  {
    selector: ".op-journey-steps > article",
    y: 52,
    stagger: 120,
  },

  // What We Offer
  {
    selector: ".offer-selector",
    x: -50,
    y: 24,
  },
  {
    selector: ".offer-panel-photo img",
    image: true,
    scale: 1.09,
    duration: 1000,
  },
  {
    selector: ".offer-panel-copy > :is(h3,p)",
    x: 48,
    y: 22,
    stagger: 100,
  },

  // Product Categories
  {
    selector: ".op-category-grid > :is(.op-category-intro,.op-category-tile)",
    y: 48,
    scale: 0.96,
    stagger: 85,
  },

  // Our Approach, Quality and Pan-India
  {
    selector: ".about-bento > .bento-card:nth-child(odd)",
    x: -48,
    y: 40,
    scale: 0.98,
    stagger: 110,
  },
  {
    selector: ".about-bento > .bento-card:nth-child(even)",
    x: 48,
    y: 40,
    scale: 0.98,
    stagger: 110,
  },

  // Founder
  {
    selector: ".op-founder-note > div:first-child > :is(h2,h3,strong,p,span)",
    x: -60,
    y: 20,
    duration: 1000,
    stagger: 110,
  },
  {
    selector: ".op-founder-note > .op-photo img, .op-founder-note img",
    image: true,
    scale: 1.1,
    duration: 1150,
  },

  // Why Choose Outpickz
  {
    selector: ".op-benefits > article",
    y: 52,
    scale: 0.98,
    stagger: 100,
  },

  // How Shopping Works
  {
    selector: ".op-how-intro > :is(h2,p,a)",
    x: -45,
    y: 25,
    stagger: 100,
  },
  {
    selector: ".op-how-step",
    y: 52,
    stagger: 130,
  },

  // Future of E-Commerce
  {
    selector: ".op-future > div:first-child > :is(h2,p,a)",
    x: -48,
    y: 22,
    stagger: 100,
  },
  {
    selector: ".op-future > .op-photo img",
    image: true,
    scale: 1.1,
  },

  // Outpickz Journal
  {
    selector: ".op-journal > article",
    y: 52,
    scale: 0.98,
    stagger: 120,
  },

  // Our Commitment
  {
    selector: ".op-commit > div > :is(h3,p), .op-commit > a",
    y: 45,
    stagger: 100,
  },

  // Remaining section headings
  {
    selector: ".op-reveal > h2",
    y: 50,
  },
];

export default function useScrollMotion(pageRef) {
  useEffect(() => {
    const page = pageRef.current;

    if (
      !page ||
      !("IntersectionObserver" in window) ||
      typeof Element.prototype.animate !== "function"
    ) {
      return;
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const items = new Map();

    let enterObserver;
    let resetObserver;

    // Cancel animation without affecting original styles
    function cancel(item) {
      if (!item.animation) return;

      const animation = item.animation;

      item.animation = null;
      animation.onfinish = null;
      animation.cancel();
    }

    // Prepare faster and smoother animation
    function prepare(item) {
      cancel(item);

      const { node, group, index } = item;

      const mobile = window.innerWidth <= 767;

      const x = group.image || mobile ? 0 : group.x || 0;

      const y = group.image
        ? 0
        : mobile
          ? Math.max(28, Math.round((group.y || 50) * 0.75))
          : (group.y ?? 45);

      const scale = group.scale || 1;

      const animation = node.animate(
        [
          {
            opacity: group.image ? 0.35 : 0.25,
            translate: `${x}px ${y}px`,
            scale: String(scale),
          },
          {
            opacity: 1,
            translate: "0px 0px",
            scale: "1",
          },
        ],
        {
          // Faster animation duration
          duration: Math.round((group.duration || 900) * 0.6),

          // Reduced stagger delay
          delay:
            Math.round((group.delay || 0) * 0.4) +
            Math.min(Math.round((index % 5) * (group.stagger || 0) * 0.4), 120),

          easing: "cubic-bezier(.22, 1, .36, 1)",
          fill: "both",
        },
      );

      animation.pause();
      animation.currentTime = 0;

      item.animation = animation;
      item.started = false;

      animation.onfinish = () => {
        if (item.animation === animation) {
          cancel(item);
        }
      };
    }

    // Cleanup animations
    function stop() {
      enterObserver?.disconnect();
      resetObserver?.disconnect();

      enterObserver = undefined;
      resetObserver = undefined;

      items.forEach(cancel);
      items.clear();

      page.classList.remove("op-scroll-motion-ready");
    }

    // Start scroll animation
    function start() {
      if (motionPreference.matches || enterObserver) {
        return;
      }

      // Start animation earlier while scrolling
      enterObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const item = items.get(entry.target);

            if (
              !item ||
              item.started ||
              !entry.isIntersecting ||
              entry.intersectionRatio < 0.03
            ) {
              continue;
            }

            item.started = true;

            item.animation?.play();
          }
        },
        {
          rootMargin: "0px 0px -8% 0px",
          threshold: [0, 0.03],
        },
      );

      // Replay animation on scroll up and down
      resetObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const item = items.get(entry.target);

            if (item?.started && !entry.isIntersecting) {
              prepare(item);
            }
          }
        },
        {
          rootMargin: "160px 100px 160px 100px",
          threshold: 0,
        },
      );

      // Register all section animations
      for (const group of groups) {
        page.querySelectorAll(group.selector).forEach((node, index) => {
          // Avoid duplicate and nested animations
          if (
            items.has(node) ||
            [...items.keys()].some((parent) => parent.contains(node))
          ) {
            return;
          }

          if (!node.getClientRects().length) {
            return;
          }

          const item = {
            node,
            group,
            index,
            animation: null,
            started: false,
          };

          items.set(node, item);

          const rect = node.getBoundingClientRect();

          // Keep visible content displayed after refresh
          const visibleOnRefresh =
            window.scrollY > 1 &&
            rect.bottom > 0 &&
            rect.top < window.innerHeight;

          const alreadyInReadingArea =
            rect.bottom > 0 && rect.top < window.innerHeight * 0.65;

          if (visibleOnRefresh || alreadyInReadingArea) {
            item.started = true;
          } else {
            prepare(item);
          }

          enterObserver.observe(node);
          resetObserver.observe(node);
        });
      }

      // Preserve existing white gradient CSS
      page.classList.add("op-scroll-motion-ready");
    }

    function changePreference() {
      if (motionPreference.matches) {
        stop();
      } else {
        start();
      }
    }

    start();

    motionPreference.addEventListener?.("change", changePreference);

    return () => {
      stop();

      motionPreference.removeEventListener?.("change", changePreference);
    };
  }, [pageRef]);
}
