# GrowthForge Discovery Report v1.0

## Phase status

- Phase 1 — Idea Intake: complete
- Phase 2 — Discovery & Research: complete
- Phase 3 — Content & UX Architecture: complete
- Phase 4 — 3D/Motion Build & Inner Pages: complete
- Phase 5 — QA, Owner Approval & Release: complete
- Owner approval: **Approved**
- Deployment: **Live** — `https://control-center-seven-pi.vercel.app/preview/growthforge-marketing-agency`

## Working positioning

GrowthForge is a strategy-led marketing partner for ambitious businesses that need a clearer story, stronger digital presence and measurable demand. The brand should feel sharp, thoughtful and commercially useful — not like a generic social-media agency.

## Priority audience segments

1. Founder-led service businesses ready to move beyond referrals.
2. Growing ecommerce brands with traffic but weak conversion.
3. B2B teams that need authority, demand generation and a clearer sales story.
4. Established local businesses preparing for a modern brand and digital relaunch.

## Core service system

1. **Brand Strategy** — positioning, messaging and identity direction.
2. **Web & Digital Experience** — websites, product storytelling and conversion journeys.
3. **SEO & Content** — search visibility, editorial systems and useful content.
4. **Paid Growth** — campaign strategy, creative and landing-page testing.
5. **Social & Brand Presence** — content systems and channel consistency.
6. **Analytics & Growth Planning** — measurement, reporting and prioritised roadmaps.

## Conversion journey

1. Visitor recognizes a business problem in the hero statement (“THE REVEAL / Build the Reality.”).
2. Scroll and motion reveal the connected system: Strategy. Design. Growth.
3. Visitor sees a relevant service system rather than a disconnected list, with a detail page for each discipline.
4. Process and approach content reduce perceived risk and explain how work happens.
5. Point-of-view writing (Insights) and clearly labelled concept work build trust without fabricated proof.
6. A short brief form (footer compact form or full Contact page form) starts a qualified conversation.

## Message architecture

- **Hero**: Imagine the future. Then build the reality. GrowthForge helps ambitious teams sharpen their story, design the experience and grow what comes next.
- **Mid-scroll chapter**: One connected system — Strategy. Design. Growth. Built to turn attention into a more confident next move.
- **Services**: Built to move your business forward. Six disciplines, one connected system.
- **Work**: Ideas in motion. Built to be felt. Illustrative concept directions only.
- **Approach**: Clarity first. Momentum always. Four phases — Discover, Define, Design, Deliver.
- **Agency**: Good marketing is not louder. It is clearer. Clarity is a growth strategy; craft is commercial; honest partnership.
- **Insights**: Useful thinking. No filler. Six practical articles on positioning, digital experience and growth.
- **Contact**: Let’s make something real. Full project brief with service type, indicative budget and consent note.

## Guardrails and open items

These are ongoing guardrails, not release blockers — the site is live and compliant with them:

- No guaranteed revenue, ranking, ROAS or vanity metrics are promised.
- All five work entries are labelled illustrative concepts, not client engagements or completed results.
- No fake testimonials, client logos, awards or unsupported numbers appear anywhere.
- Real client proof, approved case studies and testimonials should replace concept entries only when supplied and approved.
- Service packages, pricing model and lead qualification process are still owner decisions.
- Privacy and Terms pages are practical templates and should receive final legal review before commercial reliance.
- MongoDB Atlas (`MONGODB_URI` / `MONGODB_DB`) is not yet configured. Local development writes to the git-ignored queue file; Vercel cannot persist leads without MongoDB and the API reports the failure instead of claiming success. Configure Atlas before accepting production enquiries.
- Analytics/tag manager IDs are not installed; add an approved measurement tool if campaign reporting is required.

## QA evidence summary

- Build: Next.js 16.5.3 production build passes; all preview, page and detail routes compile.
- Routes: Home, Services, 6 service details, Work, 5 concept details, Approach, Agency, Insights, 6 insight articles, Contact, Privacy and Terms return 200 with unique metadata.
- Invalid pages, invalid details and extra sub-segments return 404 with the custom GrowthForge not-found page.
- Desktop (1440×900) and mobile (390×844): zero console errors, zero failed requests, zero broken images, no horizontal overflow.
- Interactions: hero scroll chapter transition verified; mobile work gallery reworked to a readable stacked layout; contact form POST verified against `/api/work`; read-only serverless fallback added.
- Accessibility: skip link, semantic landmarks, active nav `aria-current`, focus-visible rings, keyboard-accessible accordion cards and reduced-motion hero fallback.
- Performance round: self-hosted fonts, AVIF/WebP hero with compressed JPG fallback, recompressed concept WebPs, `framer-motion` removed, heavy blur filters and continuous mobile loops removed, below-fold home sections deferred. Local production probe: home desktop FCP/LCP dropped from ~3.54s to ~0.56s, long-task time from 1003ms to 124–238ms, and transfer from 1162KB to 391KB (JS 260KB → 210KB); request count stayed essentially flat (26 → 28). CPU-throttled headless mobile timings varied widely with machine load, so desktop figures are the stable reference.
- Internal linking audit: all 26 preview routes return 200 with unique titles, every route is reachable in one click from the home page, no orphan pages, and no broken internal links or anchors.

## Handoff

Research, content, design and engineering are closed out. The Final QA Manager recorded approval and the production preview is live. Remaining optional activations are ownership/operations decisions: MongoDB Atlas credentials, real client proof and legal review.
