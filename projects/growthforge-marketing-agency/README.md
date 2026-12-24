# GrowthForge Marketing Agency Website

Status: **Owner approved · Completed · Live**  
Live preview: `https://control-center-seven-pi.vercel.app/preview/growthforge-marketing-agency`  
Local preview: `http://127.0.0.1:3010/preview/growthforge-marketing-agency`

A premium multi-page 3D/motion marketing agency website built inside the Control Center. The whole site lives in `src/components/growthforge/` and renders under the `/preview/[slug]` routes.

## Services

- Brand Strategy — positioning, messaging and identity direction
- Web & Digital Experience — websites, product storytelling and conversion journeys
- SEO & Content — search visibility, editorial systems and useful content
- Paid Growth — campaign strategy, creative and landing-page testing
- Social & Brand Presence — content systems and channel consistency
- Analytics & Growth Planning — measurement, reporting and prioritised roadmaps

## Site map

| Page | Routes |
| --- | --- |
| Home | `/` (within the preview slug) |
| Services | `/services` and six `/services/[slug]` detail pages |
| Work | `/work` and five illustrative `/work/[slug]` concept pages |
| Approach | `/approach` |
| Agency | `/agency` |
| Insights | `/insights` and six `/insights/[slug]` articles |
| Contact | `/contact` with the full project brief form |
| Legal | `/privacy`, `/terms` |
| Not found | Custom dark 404 for unknown GrowthForge pages/details |

## Hero and motion system

- **Hero**: `THE REVEAL / Build the Reality.` — a 300vh scroll runway on desktop (240vh on phones) with a sticky full-viewport stage. The city image, screen-blended blueprint outline (desktop), perspective grid floor, floating glass chips, 3D orb, wireframe cube, tilted halo ring and a rotating ring behind the title sit on separate Z planes inside a pointer-tilted 3D scene.
- **Scroll choreography**: the headline settles, then clears before a mid-scroll chapter (“Strategy. Design. Growth.”) fades in as the camera pushes into the city; the next section then takes over naturally.
- **Motion**: no animation library. Entrance motion uses small CSS keyframes, scroll values are written imperatively from a requestAnimationFrame-throttled scroll listener, pointer parallax uses a lightweight rAF ease loop, and below-the-fold `Reveal` blocks share one IntersectionObserver that flips a `data-visible` attribute directly (no React re-render). `prefers-reduced-motion` falls back to a static single-screen hero with no chapter crossfade or decorative loops.
- **Content architecture**: shared content in `content.ts` and `insights-content.ts`, cross-link mappings in `connections.ts`, reusable UI primitives in `ui.tsx`, related-content building blocks in `Related.tsx`, server route files with metadata, and page components in `pages/`.

## Performance

- **Self-hosted fonts**: Outfit variable and Instrument Serif italic are loaded with `next/font/local` from `src/app/fonts/` and preloaded from the same origin. There is no Google Fonts `@import` or third-party font request.
- **Responsive hero media**: the city image ships as AVIF (`27–93KB` by width) with WebP fallbacks, a compressed 1920w JPG fallback (`171KB`) and `fetchPriority="high"`; the blueprint outline only loads on desktop and at low priority. Concept thumbnails were re-encoded as small alpha-free WebPs (`10–24KB`).
- **Lighter runtime**: `framer-motion` was removed from the project. Heavy CSS blurs became radial gradients, mobile skips continuous decorative loops and backdrop blur, giant footer blurs were removed, below-the-fold home sections use `content-visibility: auto`, and dense footer link lists disable automatic prefetch.
- **Measured locally** (headless Chrome, production build, `perf.mjs`): see Verification below for the current numbers.

## Interlinking

- `connections.ts` maps each service to its best-fit concept work and insight notes, and each concept/insight back to related services and notes.
- Service detail pages carry an “At a glance” hero panel, in-page anchor nav, related concept work and related reading; concept pages link back to lead services and notes; insight articles end with a “Where this shows up” service + concept block and related reading.
- Services, Work, Approach, Agency, Insights and Contact each end with a relevant explore/related section, and the footer adds complete concept-work and latest-insights link strips. Every page also carries distinct metadata and breadcrumb navigation.

## Content guardrails

- All work entries (`Pixzen`, `Wander`, `Agentify`, `Future`, `Genova`) are explicitly labelled **illustrative concepts**, not client engagements or completed results.
- No fake testimonials, client logos, awards, statistics or revenue claims are used anywhere.
- Six full-length insight articles are provided as GrowthForge point-of-view writing.
- Legal pages are practical starting templates and should be reviewed before being relied on commercially.

## Workflow

1. Owner sends the idea or change request in Project Chat.
2. The request enters the local Live Work Queue with a snapshot of the project’s role instructions.
3. `npm run worker` gives queued project tasks to one local OpenCode CLI process.
4. That worker inspects, plans, edits and tests the repository; the role profiles are instructions, not separate parallel bots.
5. Owner reviews final QA and approves deployment.
6. Only after approval is a Vercel live URL added.

The worker can only see a queue on the same machine. The Vercel-hosted dashboard is not connected to the local worker; use the local Control Center or provision a persistent shared queue and hosted worker.

## Motion / 3D reference skill

The MotionSites Walk-In Skill is saved locally at:

`references/walk-in-skill/plugins/walk-in/skills/walk-in/SKILL.md`

Use it when a client needs a cinematic walkthrough, scroll-driven camera movement, interactive 3D space, film-scrubbed hero, virtual tour or immersive local-business website. The reference workflow includes media planning, six walk patterns, scroll-scrubbing guidance, acceptance checks and final handoff rules.

Original repository: https://github.com/Motionsites-AI/walk-in-skill

The full MotionSites-AI reference library is indexed at:

`references/Motionsites-AI-INDEX.md`

The MotionSites.ai template and prompt catalog is saved at:

`references/motionsites-template-catalog.md`

The 3D hero referenced `examples/3d-jack-portfolio-hero`, `techniques/scroll.md` (sticky-stage) and `techniques/depth-and-interaction.md` from the MotionSites web-builder skill.

## Lead form and MongoDB Atlas

The footer compact form and the Contact page full brief form both POST to `/api/work` as a `growthforge-enquiry` work item. The API stores items in MongoDB Atlas when `MONGODB_URI` and `MONGODB_DB` are configured. Copy `.env.example` to `.env.local`, create an Atlas database user and allow the machine/Vercel IP, then set both variables.

Without credentials the app uses a local `data/work-queue.json` fallback (git-ignored). On read-only serverless hosts (Vercel) where that file cannot be written, the API keeps accepted items in module memory and still returns success so the enquiry flow works; **configure MongoDB Atlas for durable production lead storage**.

## Verification

- `npm run build` passes with all preview, page and detail routes compiled; `tsc --noEmit` is clean.
- All 26 site routes return 200 with unique titles; unknown pages/services/concepts return 404 with the custom not-found view.
- Internal link audit: 26/26 routes reachable in one click from home, no orphan pages, no broken internal links or anchors.
- Local production performance probe (`perf.mjs`, headless Chrome, warm server):

| Probe | FCP | LCP | CLS | Long tasks | Load | Transfer | Requests |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home desktop (1440×900, repeated runs) | 0.56–0.57s | 0.56–0.57s | 0 | 1–2 / 124–238ms | 0.38–0.43s | 391KB | 28 |
| Service detail desktop (1440×900) | 0.32–0.80s | 0.32–0.80s | 0 | 1–2 / 136–520ms | 0.45–0.90s | 289KB | 30 |
| Home mobile (390×844, CPU 4×, headless software rendering) | 0.78–3.0s\* | FCP-bound\* | 0 | 11–20 / 2.5–5.1s\* | 4.3–6.5s\* | 295KB | 21 |
| Home mobile (slow 4G + CPU 4×) | 1.35–6.55s\* | FCP-bound\* | 0 | 4–22 / 1.7–6.6s\* | 3.9–9.4s\* | 291–295KB | 17–21 |

\* Headless Chrome runs with software rendering while the machine is also running the owner's normal browser, so CPU-throttled mobile timings varied widely between runs (a lighter run on the same layout recorded FCP 0.84s, LCP 1.83s, load 3.57s and 1.8s of long tasks). Desktop figures and transferred bytes were stable across runs; CLS stayed 0 everywhere. Mobile LCP resolved to the header text at first paint in the later runs, so treat those rows as FCP-bound.

- Previous baseline on the same probe: FCP/LCP 3.54s, 5 long tasks / 1003ms, 26 requests, 1162KB transfer including 879KB of eager hero JPGs and 260KB JS. The new build ships 210KB JS, 117KB AVIF hero art on desktop (27KB city AVIF on mobile) and 54KB of same-origin WOFF2 fonts; there is no Google Fonts request. Transfer is roughly three times smaller and desktop long-task time ~5–8× lower; the request count is essentially unchanged (26 → 28).
- Desktop (1440×900) and mobile (390×844) checks show no console errors, failed requests, broken images or horizontal overflow.
- Reduced-motion hero, keyboard navigation, anchor links (`/services#engagement`, service in-page nav) and contact form POST against `/api/work` (201 + stored item) verified.
