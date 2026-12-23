# GrowthForge Marketing Agency Website

The only active project workspace in the agency control center.

## Services

- Brand strategy and positioning
- SEO and content marketing
- Paid advertising and campaign management
- Social media management
- Website design and conversion optimization
- Analytics, reporting and growth consulting

## Workflow

1. Owner sends the idea or change request in Project ChatGPT.
2. The request enters the local Live Work Queue.
3. `npm run worker` gives the request to the local OpenCode worker.
4. Agents inspect, plan, build and test inside this folder.
5. Owner reviews final QA and approves deployment.
6. Only after approval is a Vercel live URL added.

Local preview: `http://127.0.0.1:3010/preview/growthforge-marketing-agency`

## Motion / 3D reference skill

The MotionSites Walk-In Skill is saved locally at:

`references/walk-in-skill/plugins/walk-in/skills/walk-in/SKILL.md`

Use it when a client needs a cinematic walkthrough, scroll-driven camera movement, interactive 3D space, film-scrubbed hero, virtual tour or immersive local-business website. The reference workflow includes media planning, six walk patterns, scroll-scrubbing guidance, acceptance checks and final handoff rules.

Original repository: https://github.com/Motionsites-AI/walk-in-skill

The full MotionSites-AI reference library is indexed at:

`references/Motionsites-AI-INDEX.md`

The MotionSites.ai template and prompt catalog is saved at:

`references/motionsites-template-catalog.md`

## MongoDB Atlas

The local work queue and GrowthForge contact briefs support MongoDB Atlas. Copy `.env.example` to `.env.local`, create a MongoDB Atlas database user and allow the development machine IP, then set `MONGODB_URI` and `MONGODB_DB`. Without credentials, the app safely uses the local `data/work-queue.json` fallback.
