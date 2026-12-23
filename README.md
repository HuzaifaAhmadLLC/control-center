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

The workspace currently contains one active project: **GrowthForge Marketing Agency Website**. Its source workspace is `projects/growthforge-marketing-agency`. Projects remain local while agents build and test; Vercel deployment is only allowed after final owner approval.

## Local OpenCode worker

Send an idea or change request from **Project ChatGPT**, then run the local bridge from the project root:

```powershell
npm run worker
```

The worker reads `data/work-queue.json`, runs the local `opencode run` command inside the relevant project folder and writes status/output back for **Live Work Queue**. OpenCode must be installed and available on PATH.

## Seed workspace

Stored in browser `localStorage` under key `cc_data_v10`. Clearing site data resets to one local-only GrowthForge project, 15 fully trained software agents, Phase 2 discovery work, local previews, reports, chat, approvals and a work queue. Vercel links are added only after final approval. For real production use, connect a proper backend/database and real auth.

## Build

```powershell
npm run build
```
