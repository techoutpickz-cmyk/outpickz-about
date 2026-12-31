'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Pause, Play, BadgeCheck, ShoppingBag, HeartHandshake, PackageCheck, ShieldCheck, Truck, Gem, ShoppingCart, Sparkles } from 'lucide-react';

const slides = [
  {
    image: '/about/hero-warehouse-conveyor.webp',
    title: 'Everyday essentials.',
    accent: 'Extraordinary value.',
    description: 'Find products that fit your life, your needs and your style.',
    highlights: [
      { icon: BadgeCheck, title: 'Quality Picks', text: 'Thoughtfully selected products' },
      { icon: ShoppingBag, title: 'Smart Shopping', text: 'Convenience in every purchase' },
      { icon: HeartHandshake, title: 'Genuine Value', text: 'More for your everyday life' },
    ],
  },
  {
    image: '/about/hero-packing.webp',
    title: 'Good finds.',
    accent: 'Made for real life.',
    description: 'Thoughtfully selected essentials for a simpler everyday.',
    highlights: [
      { icon: PackageCheck, title: 'Curated Products', text: 'Chosen with care' },
      { icon: ShieldCheck, title: 'Shop with Trust', text: 'Customer-first experience' },
      { icon: Truck, title: 'Pan-India Reach', text: 'Connecting customers nationwide' },
    ],
  },
  {
    image: '/about/hero-warehouse-parcel.webp',
    title: 'Shopping made',
    accent: 'beautifully simple.',
    description: 'Discover everyday products, without the everyday hassle.',
    highlights: [
      { icon: Gem, title: 'Discover Better', text: 'Useful everyday essentials' },
      { icon: ShoppingCart, title: 'Shop Smarter', text: 'Simple and convenient' },
      { icon: Sparkles, title: 'Live Better', text: 'Value in every choice' },
    ],
  },
];

const DELAY = 5000;

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const root = useRef(null);
  const touch = useRef(null);
  const current = slides[active];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    const onVisibility = () => setPageVisible(!document.hidden);
    apply();
    onVisibility();
    mq.addEventListener('change', apply);
    document.addEventListener('visibilitychange', onVisibility);
    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 })
      : null;
    if (root.current) observer?.observe(root.current);
    return () => {
      mq.removeEventListener('change', apply);
      document.removeEventListener('visibilitychange', onVisibility);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (paused || hovered || focused || reduced || !visible || !pageVisible) return;
    const timer = window.setTimeout(() => setActive(index => (index + 1) % slides.length), DELAY);
    return () => window.clearTimeout(timer);
  }, [active, paused, hovered, focused, reduced, visible, pageVisible]);

  const move = delta => setActive(index => (index + delta + slides.length) % slides.length);

  return (
    <section
      ref={root}
      className="op-hero-slider"
      aria-roledescription="carousel"
      aria-label="About Outpickz"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          move(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      onTouchStart={event => {
        const point = event.changedTouches[0];
        touch.current = { x: point.clientX, y: point.clientY };
      }}
      onTouchEnd={event => {
        if (!touch.current) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - touch.current.x;
        const dy = point.clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
      }}
      onTouchCancel={() => { touch.current = null; }}
    >
      <div className="op-slider-media" aria-hidden="true">
        {slides.map((slide, index) => (
          <div className={'op-slider-image' + (index === active ? ' is-active' : '')} key={slide.image}>
            <Image src={slide.image} alt="" fill priority={index === 0} loading={index === 0 ? undefined : 'eager'} sizes="100vw" unoptimized draggable={false} />
          </div>
        ))}
      </div>
      <div className="op-slider-copy" role="group" aria-roledescription="slide" aria-label={`${active + 1} of ${slides.length}`}>
        <div className="op-slider-content" key={active}>
          <div className="op-slider-eyebrow">
            <span className="op-slider-kicker">
              <span className="op-slider-brand-icon" aria-hidden="true">
                <Image src="/about/logo.webp" width={108} height={40} alt="" unoptimized />
              </span>
              About Outpickz
            </span>
          </div>
          <h1>
            <span className="op-slider-line"><span>{current.title}</span></span>
            <span className="op-slider-line"><em>{current.accent}</em></span>
          </h1>
          <p>{current.description}</p>
          <ul className="op-slider-highlights" aria-label="Outpickz shopping highlights">
            {current.highlights.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon size={26} strokeWidth={2} aria-hidden="true" />
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <a className="op-btn op-slider-cta" href="https://outpickz.com/Products">Explore Products <ArrowRight size={17} /></a>
        </div>
      </div>
      <div className="op-slider-controls">
        <div className="op-slider-dots" role="group" aria-label="Select banner">
          {slides.map((slide, index) => (
            <button type="button" key={slide.image} className="op-slider-dot"
              aria-label={`Show banner ${index + 1}: ${slide.title}`}
              aria-pressed={index === active} onClick={() => setActive(index)} />
          ))}
        </div>
        {!reduced && <button type="button" className="op-slider-pause"
          aria-label={paused ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
          onClick={() => setPaused(value => !value)}>
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>}
      </div>
    </section>
  );
}
