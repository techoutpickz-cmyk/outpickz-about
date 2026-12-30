# Outpickz About Us — smooth scroll animation update

## Run

npm install
npm run dev

Open http://localhost:3000/about.

## Updated items
- Pan-India Service: new 1200 × 800 local WebP delivery photo.
- Hero: desktop minimum height increased from 320px to a responsive 350–400px, with a modest increase in mobile photo height. Same content and orange/white layout.
- Motion: based on the live Outpickz Dropshipping reference, scroll-linked fade, side reveal, vertical reveal and staggered card scaling. Motion follows scroll progress in both directions, with eased interpolation using a passive scroll listener and requestAnimationFrame only while moving or settling. Hero has a 0.85s copy entrance, 0.95s fade, and gentle 4.5s image zoom. Reduced-motion preference is respected.
- Footer: orange chevron-right icons before the three Important Links, with a small hover slide.
- Other sections, logo, original cart and India map, previous photos, 32px hero heading, 18px section headings and 14px body and labels kept unchanged.

## Files
- app/about/page.jsx
- app/about/components/ReferenceOffer.jsx
- app/about/components/ApproachBento.jsx
- app/about/components/useScrollMotion.js
- app/about/about.css
- app/about/reference-sections.css
- app/about/smooth-motion.css
- public/about/ (images, original icons, fonts)

To replace the first Approach photo, save your WebP screenshot to public/about/approach.webp.

For an existing Next.js project, copy app/about and public/about, install lucide-react if needed, and avoid duplicate header/footer. Adjust example navigation links to your real routes.

## Validation
All JS/JSX syntax parsed. A simulated scroll test verified start, intermediate progress, full reveal, reverse motion and cleanup. CSS, image paths, unchanged original cart/map assets, and ZIP integrity checked. The reference website was viewed live; the updated Next.js project was not built or rendered in a browser because the required project runtime/local browser executable were unavailable. The new delivery photo is AI-generated photography-style imagery.
