# Control Center — AI Website Development Agency

Unified Owner/Admin control center for a website development agency. It manages projects and role-instruction profiles and can send coding tasks to one local OpenCode worker. Built with Next.js, TypeScript and Tailwind. Most dashboard data is client-side (`localStorage`); the local work queue uses JSON, and durable hosted enquiries need MongoDB.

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
- **Agent Office** — live local worker heartbeat plus editable role-instruction profiles; one worker process, not simulated parallel bots
- **Project Chat** — project briefs and website maintenance tasks sent to the local queue with clear delivery status
- **Live Work Queue** — coding tasks, owner-triaged website enquiries, worker status and task output
- **Reports & History** — QA, bug, progress and final reports
- **Approvals** — project manager/final QA approval gate before publishing
- **Members & Access** — Owner-controlled human accounts, roles and passwords

## Software agent pipeline

The configured role profiles provide analysis, planning, implementation, QA and handoff instructions to one local OpenCode run. They are not separate parallel workers; the worker does not claim a role is online unless its local heartbeat is present.

## Active project

The workspace currently contains one active project: **GrowthForge Marketing Agency Website** — owner approved, completed and live at `https://control-center-seven-pi.vercel.app/preview/growthforge-marketing-agency`. Its source workspace is the Control Center repository root (`src/components/growthforge/`); its brief and project notes live in `projects/growthforge-marketing-agency/`.

The GrowthForge site is a full multi-page 3D/motion build: a scroll-driven sticky 3D hero (“THE REVEAL / Build the Reality.”), Services + six service details, Work + five illustrative concept details, Approach, Agency, Insights + six articles, Contact, Privacy, Terms and a custom 404. All work is clearly labelled as illustrative concepts; no fake proof or metrics are used. Production deploys remain owner-approval gated.

The latest polish round made the home page substantially faster (self-hosted fonts, responsive AVIF/WebP hero media, no animation library, lighter visuals and deferred below-fold sections) and deepened internal linking: every service, concept and insight links to related services, concept work and notes, with explore sections across the main pages and complete concept/insight strips in the footer. All 26 preview routes are reachable in one click from the home page with unique titles and no broken links or anchors.

## Local OpenCode worker

The Project Chat creates a work item; one local OpenCode CLI worker executes it. Agent Office entries are role profiles, not fifteen separately running model processes.

Install the OpenCode V2 CLI (npm 11 requires explicitly allowing its native-binary install script), connect an account, then start the worker from the Control Center root:

```powershell
npm install --global --allow-scripts=@opencode/cli @opencode/cli
& "$env:APPDATA\npm\opencode.cmd" auth login
npm run build
npm run agency:start
```

`agency:start` starts the local Control Center and worker in the background; open `http://127.0.0.1:3010` and submit tasks from Project Chat. Stop both with `npm run agency:stop`. The worker reads `data/work-queue.json`, runs `opencode run` inside the selected workspace, tracks changed files and updates `data/worker-status.json` for the **Live Work Queue** heartbeat. GrowthForge maintenance tasks target the repository root; new project folders are created when their first task is run. `npm run worker -- --once` processes one queued coding task and exits.

GrowthForge website enquiries are intentionally excluded from automatic code execution and remain in the queue for owner follow-up. The worker is local-only: a worker on this PC cannot connect to the Vercel-hosted Control Center. Hosted automation needs a durable shared queue/database and an always-on worker on a reachable host. Without MongoDB, Vercel cannot durably store enquiries; the API returns an error instead of claiming the lead was saved.

The same `/api/work` endpoint receives GrowthForge website enquiries (compact footer form and full Contact page brief). Items persist in MongoDB Atlas when `MONGODB_URI` and `MONGODB_DB` are set; otherwise local development uses the git-ignored `data/work-queue.json`. The Vercel deployment requires MongoDB for durable lead capture.

## Seed workspace

Stored in browser `localStorage` under key `cc_data_v17`. Clearing site data resets to the owner-approved, live GrowthForge project, 15 configured role profiles, recorded build/QA/release history, reports, chat, approvals and a work queue. Production URLs are recorded only after owner approval. For real production use, connect a proper backend/database and real auth.

## Build

```powershell
npm run build
```
