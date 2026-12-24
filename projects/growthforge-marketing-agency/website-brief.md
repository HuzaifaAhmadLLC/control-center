# GrowthForge Website Brief v1.0

## Direction

A premium, cinematic 3D/motion marketing agency website: deep navy-indigo base (`#0c1128`), electric cyan (`#00f0ff`) and violet (`#b026ff`) accents, bold Outfit display typography, glass surfaces and a layered scroll-driven hero. The tone is sharp, confident and commercially useful — strategy-led, never gimmicky.

The earlier warm-paper / forest-green direction was superseded after the owner asked for a MotionSites-inspired 3D hero matching the “THE REVEAL / Build the Reality.” city reference.

## Hero direction

- 300vh scroll runway with a sticky full-viewport stage inside `.gf-hero`.
- Z-layered 3D scene: illustrated city skyline, screen-blended blueprint outline, perspective grid floor, floating glass capability chips, 3D orb, wireframe cube, tilted halo ring and a rotating ring behind the title.
- Pointer-driven tilt and parallax with lightweight rAF smoothing; scroll-driven camera push, outline fade and title repositioning. Scroll is handled imperatively with no animation library.
- Headline “Build the / Reality.” with gradient second line; clears fully before the mid-scroll chapter “Strategy. Design. Growth.” fades in, so the two messages never overlap.
- Responsive delivery: AVIF/WebP hero art with compressed JPG fallback, self-hosted fonts via `next/font/local`, outline hidden and decorative loops paused on phones, 240vh mobile runway.
- Reduced-motion mode: static single-screen hero, no chapter crossfade, no floating animations.

## Final sitemap

- Home (`/`)
- Services (`/services`) + six detail pages (`/services/[slug]`)
- Work (`/work`) + five illustrative concept pages (`/work/[slug]`)
- Approach (`/approach`)
- Agency (`/agency`)
- Insights (`/insights`) + six full articles (`/insights/[slug]`)
- Contact (`/contact`)
- Privacy (`/privacy`) and Terms (`/terms`)
- Custom 404 for unknown GrowthForge pages and details

## Implemented scope

- 3D/motion hero and shared sticky glass navbar with active-route indicators and mobile menu.
- Home sections: audience marquee (“Who we work with”), six-service accordion/grid with detail links, interactive expanding Work gallery (stacked cards on mobile), animated four-phase Approach visual, Agency values teaser, Insights preview, CTA band and rich footer with compact brief form.
- Services page with capability overview, engagement models (`#engagement` anchor), FAQ, detail links, related concept work and related insights; per-service detail pages with deliverables, process, “At a glance” panel, anchor nav, related services, related concepts and related reading.
- Work archive with concept disclosure banner, service tags, a six-discipline service index and related insights; per-concept detail pages clearly labelled “Illustrative Concept” with snapshot panel, linked discipline pills, related notes and related services.
- Approach page: four-phase method, principles, engagement models, working rhythm, FAQ and an explore grid linking to the rest of the site.
- Agency page: point of view, values, disciplines (with direct service links), who we work with, what we will not do and an explore grid.
- Insights index (topic cards linked to services, explore grid) and six full-length articles with takeaways, author/date/read time, sidebar links to a related service and concept, a “Where this shows up” block, related notes and CTA.
- Contact page: full project brief form (name, email, company, service type, budget pills, brief, consent note) posting to `/api/work`, email contact card, what-happens-next guidance, FAQ and explore grid; footer with service, company, complete concept-work and latest-insights link strips.
- Legal pages (Privacy, Terms) using a shared LegalPage layout.
- Server route files with per-page metadata, Open Graph images, metadataBase and proper 404 handling.
- Shared content model (`content.ts`, `insights-content.ts`), UI primitives (`ui.tsx`) and localized visual media under `public/growthforge/`.

## Acceptance criteria

- [x] Message is understandable within five seconds.
- [x] Hero delivers real 3D depth, motion and scroll-driven storytelling.
- [x] Internal pages have professional depth (not thin placeholders), working detail routes and contextual cross-links across services, work and insights.
- [x] Home page is fast: self-hosted fonts, responsive AVIF/WebP hero images, no animation library and no third-party font requests.
- [x] Services are easy to scan and tied to business outcomes.
- [x] Mobile layout remains readable, CTA stays visible and no horizontal overflow occurs.
- [x] No fake testimonials, fake client logos or unsupported claims; work is labelled illustrative concept.
- [x] Contact form submits successfully through `/api/work` and handles read-only serverless hosts.
- [x] Local preview is accessible from the project dashboard and deployed to Vercel after owner approval.
