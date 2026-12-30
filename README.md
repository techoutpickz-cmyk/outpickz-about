# Outpickz About page

Open index.html directly in any modern browser, or serve this folder with a static web server (e.g. python -m http.server 8000). No npm installation, CDN, external font loading or build process is needed.

## Files
- index.html — editable page content, navigation and sections
- style.css — responsive layouts, colours, typography and animation
- script.js — scroll reveal, mobile navigation and on-page search
- assets/images/ — high-resolution, freshly generated WebP lifestyle images and icons, official supplied logo, and a generic founder placeholder
- assets/fonts/ — local Inter fonts and their open font license

## Customize before deployment
- The supplied official logo is used unchanged in the header and footer. The logo printed in generated lifestyle mockups is visually matched to that reference. Replace the generic founder portrait placeholder with the actual founder photo when available. The India map is a decorative illustration, not a geographic reference.
- Home/logo links point to outpickz.com. About, How It Works, Learn More and Get Started scroll to sections on this page.
- Contact opens an email to the address shown in the reference. Dropshipping and Creator Club currently open email enquiries; replace their URLs with actual page routes when available.
- Social profiles were not supplied, so no invented social links are included. The footer has a working back-to-top button instead.
- Adjust CSS custom properties at the top of style.css for brand colours.
- The displayed company claims and text follow the supplied design; verify their accuracy before publishing.

## Premium Minimal banner (Design 1)
The About hero uses a full-width backdrop at assets/images/about-banner.webp. This is a text-free photograph matching the chosen visual concept. The heading, full original paragraph and Learn More button remain live HTML, so they are selectable, editable, accessible and indexable. Desktop uses the whole photograph with left-aligned content. Tablet and phone use a stacked layout with the photograph focussed on the right-hand shopping bag; the rest of the page is unchanged.

Compact responsive variant: desktop hero minimum height scales between 430 and 560px; content may grow naturally if required. Shorter hero title, padding and button spacing maintain a normal banner height. The photographic asset is fitted without cutting off the branded bag on desktop, blending into the cream background. Tablets and phones use reduced spacing, a stacked layout and a dedicated, shorter image area.

## Founder and What We Offer updates
- Founder Design 3 is now a two-column warm ivory identity panel with an orange accent border, founder details, and the unchanged original profile paragraphs. No founder picture is used.
- What We Offer now has five clickable tabs. Each selects a corresponding text/image panel. Arrow keys, Home, End, Enter and Space are supported. The default is Curated Products. All content is contained in HTML and remains available if JavaScript fails.
- Offer copy was expanded into short descriptive paragraphs matching the existing brand information. Review before publishing. Two new high-resolution WebP images illustrate secure payments and customer support.
- The previous compact responsive banner and all other page sections remain unchanged.

## Bento Grid — Approach, Quality, Serving India
The three previously separate alternating sections are now one responsive bento composition. The Approach card spans two rows and features new smartphone/parcel photography (no laptop), and the two smaller cards sit on the right. Tablets and phones reorganize the cards without hiding any content. All original section IDs, headings, paragraphs, scroll animations and search integration remain intact.

## Building the Future banner
The previous small plain panel has been converted to a bright, warm-ivory warehouse banner. Its heading and original description are editable HTML and the warehouse photograph is a text-free local WebP asset. The Explore More link navigates to the existing What We Offer section. The mobile layout places the text above the image to maintain readability, with no black overlay.

## Creator Club inspired footer and smooth motion
The footer is a simple white three-column layout inspired by the live Creator Club reference, adapted to the About page's orange accent. The social and Track Your Shipment URLs were read from the reference site. About Us jumps to the current About page, Creator Club opens the supplied reference website, and Dropshipping retains the existing enquiry email link. The original label and contact address are retained where applicable.
Animations use a slower fade-up and a gentle cubic-bezier easing, staggered entry on selected content groups, refined image hover zoom, lighter mobile transitions, and reduced-motion support. No external animation libraries are needed.

What We Offer restoration: the approved vertical tab menu and image/text panel HTML have been restored verbatim. Its own reveal and tab transition timings are isolated from the new sitewide animation overrides. The side-by-side panel is retained on medium tablets where room allows, and smaller screens stack the selector and active panel. Footer and all other sections remain unchanged.

## Dropshipping-style scroll reveal and Offer fix
This revision uses the user's latest pasted HTML, preserving the removed search form, email Get Started CTA and footer edits. What We Offer uses its approved vertical selector and active image/content panel markup. Inactive panels start hidden to avoid an initial flash of all five panels. The optional search module checks that its form, input and result elements exist before attaching listeners; the Offer tabs are initialized first so a removed search form cannot break them.
The live Dropshipping reference was inspected for motion style. This implementation recreates the visual fade-up and staggered entrance feel using IntersectionObserver and CSS, not the reference site's exact animation code. Text elements reveal progressively, image/card groups fade up smoothly, and the approved Offer section retains its separate reveal. Reduced-motion preferences are respected.
