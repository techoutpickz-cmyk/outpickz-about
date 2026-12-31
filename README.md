# Outpickz About — hero carousel update

## Run locally
```bash
npm ci
npm run dev
```
Open http://localhost:3000/about.

## Changes
- Three coordinated light-themed hero backgrounds in WebP (2172 × 724).
- Photo crossfade with subtle horizontal movement, individually staggered heading, description and button animations.
- Five-second autoplay, dots, pause/resume, touch swipe and keyboard arrow navigation when focused. Autoplay pauses when the carousel is hovered, focused, off-screen, or the document is hidden; reduced-motion preference is respected.
- Hero height is responsive with a rounded photo banner on desktop and stacked content/photo on mobile.
- Existing section content, images, section layout, header and scroll-motion hook retained. The content wrapper now uses full width with responsive side gutters; footer gutters also match.
- Live outpickz.com computed font family verified as Inter, Arial, sans-serif. Reuses bundled local Inter Regular and Bold fonts. Existing 32px hero heading, 18px other headings and 14px body/labels retained.
- The phone image is a photographic mockup based on the supplied Outpickz product-page screenshot, not an exact live embedded page.

## Key files
- app/about/components/HeroSlider.jsx
- app/about/hero-slider.css
- app/about/page.jsx
- app/about/reference-sections.css
- public/about/hero-essentials.webp
- public/about/hero-unboxing.webp
- public/about/hero-shopping.webp

Source archive intentionally excludes platform-specific node_modules, build output and Git history. Reinstall dependencies using npm ci. Existing project links are unchanged; adjust them as needed when integrating into the main website.

## Validation
Next.js production build completed successfully. Existing scroll hook, motion stylesheet, and non-hero components were compared with the source archive. Browser rendering could not be completed because the execution environment lacks a working Chromium executable.

Updated About order: Hero, Who We Are, Outstanding Pickz, What We Offer, Product Categories, Our Approach, Mission & Vision, Founder, Why Choose, How Shopping Works, Future, Journal, Commitment, Footer. Existing hero and scroll motion retained. Founder is text-only. New section styling is in hero-slider.css.
