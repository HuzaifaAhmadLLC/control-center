# Control Center — AI Website Development Agency

Unified Owner/Admin control center for a website development agency. It orchestrates role-based OpenCode software agents across multiple businesses, niches and website types. Built with Next.js, TypeScript and Tailwind. All data is client-side (`localStorage`), so it deploys to Vercel without a database.

## Run locally

```powershell
cd "C:\Users\HM Traders\Desktop\Website Creation automation 1\Control Center"
npm run dev
```

Open: http://localhost:3010

## Workspace roles

- **Owner** — full access to stores, agents, projects, members and settings
- **Admin** — daily operational access to agents, projects, stores and orders
- **Manager** — project operations, agent coordination and approval workflow
- **Software Agents** — role-based OpenCode workers; they are not human members or login accounts

Owner login: `owner` / `ChangeMeNow!123`. Admin login: `admin` / `Admin@123`. The Owner creates member usernames, passwords and access from **Members & Access**.

## Agency modules

- **Agency Overview** — project pipeline, task stats, agent activity and delivery gates
- **All Projects** — multi-business website portfolio, niches, stages, progress and assigned agents
- **Agent Office** — live OpenCode worker floor with role agents, worker machines, task progress and run/pause controls
- **Project Chat** — ChatGPT-style project context, source notes and agent updates
- **Live Work Queue** — owner prompts, worker status, progress, outputs and changed-file reporting
- **Reports & History** — QA, bug, progress and final reports
- **Approvals** — project manager/final QA approval gate before publishing
- **Members & Access** — Owner-controlled human accounts, roles and passwords

## Software agent pipeline

Data Analyzer → Data Checker → Competitor Researcher → All-Rounder → Project Planner → Backend Developer → Frontend Developer → Database Developer → Testing Agent → Bug Detector → Bug Solver → Project Manager → Content Publisher → Product Lister → Final QA Manager.

## Active project

The workspace currently contains one active project: **GrowthForge Marketing Agency Website** — owner approved, completed and live at `https://control-center-seven-pi.vercel.app/preview/growthforge-marketing-agency`. Its source workspace is `projects/growthforge-marketing-agency`.

The GrowthForge site is a full multi-page 3D/motion build: a scroll-driven sticky 3D hero (“THE REVEAL / Build the Reality.”), Services + six service details, Work + five illustrative concept details, Approach, Agency, Insights + six articles, Contact, Privacy, Terms and a custom 404. All work is clearly labelled as illustrative concepts; no fake proof or metrics are used. Production deploys remain owner-approval gated.

The latest polish round made the home page substantially faster (self-hosted fonts, responsive AVIF/WebP hero media, no animation library, lighter visuals and deferred below-fold sections) and deepened internal linking: every service, concept and insight links to related services, concept work and notes, with explore sections across the main pages and complete concept/insight strips in the footer. All 26 preview routes are reachable in one click from the home page with unique titles and no broken links or anchors.

## Local OpenCode worker

Send an idea or change request from **Project ChatGPT**, then run the local bridge from the project root:

```powershell
npm run worker
```

The worker reads `data/work-queue.json`, runs the local `opencode run` command inside the relevant project folder and writes status/output back for **Live Work Queue**. OpenCode must be installed and available on PATH.

The same `/api/work` endpoint receives GrowthForge website enquiries (compact footer form and full Contact page brief). Items persist in MongoDB Atlas when `MONGODB_URI` and `MONGODB_DB` are set; otherwise they use the git-ignored local `data/work-queue.json`, with an in-memory fallback on read-only serverless hosts such as Vercel.

## Seed workspace

Stored in browser `localStorage` under key `cc_data_v17`. Clearing site data resets to the owner-approved, live GrowthForge project, 15 fully trained software agents, build/QA/release history, reports, chat, approvals and a work queue. Production URLs are recorded only after owner approval. For real production use, connect a proper backend/database and real auth.

## Build

```powershell
npm run build
```
