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

- **Hero**: `THE REVEAL / Build the Reality.` — a 300vh scroll runway with a sticky full-viewport stage. The city image, screen-blended blueprint outline, perspective grid floor, floating glass chips, 3D orb, wireframe cube, tilted halo ring and a rotating ring behind the title sit on separate Z planes inside a pointer-tilted 3D scene.
- **Scroll choreography**: the headline settles, then clears before a mid-scroll chapter (“Strategy. Design. Growth.”) fades in as the camera pushes into the city; the next section then takes over naturally.
- **Motion**: scroll values are written imperatively from Framer Motion’s `useScroll` so the sequence remains deterministic in production builds; pointer parallax uses spring-smoothed motion values. `prefers-reduced-motion` falls back to a static single-screen hero with no chapter crossfade.
- **Content architecture**: shared content in `content.ts` and `insights-content.ts`, reusable UI primitives in `ui.tsx`, server route files with metadata, and client page components in `pages/`.

## Content guardrails

- All work entries (`Pixzen`, `Wander`, `Agentify`, `Future`, `Genova`) are explicitly labelled **illustrative concepts**, not client engagements or completed results.
- No fake testimonials, client logos, awards, statistics or revenue claims are used anywhere.
- Six full-length insight articles are provided as GrowthForge point-of-view writing.
- Legal pages are practical starting templates and should be reviewed before being relied on commercially.

## Workflow

1. Owner sends the idea or change request in Project ChatGPT.
2. The request enters the local Live Work Queue.
3. `npm run worker` gives the request to the local OpenCode worker (requires `opencode` on PATH).
4. Agents inspect, plan, build and test inside this workspace.
5. Owner reviews final QA and approves deployment.
6. Only after approval is a Vercel live URL added.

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

- `npm run build` passes with all preview, page and detail routes compiled.
- All site routes return 200 with unique titles; unknown pages/services/concepts return 404 with the custom not-found view.
- Desktop (1440×900) and mobile (390×844) checks show no console errors, failed requests, broken images or horizontal overflow.
- Contact form POST verified against `/api/work` (201 + stored item).
