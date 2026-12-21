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
- **Reports & History** — QA, bug, progress and final reports
- **Approvals** — project manager/final QA approval gate before publishing
- **Members & Access** — Owner-controlled human accounts, roles and passwords

## Software agent pipeline

Data Analyzer → Data Checker → Competitor Researcher → All-Rounder → Project Planner → Backend Developer → Frontend Developer → Database Developer → Testing Agent → Bug Detector → Bug Solver → Project Manager → Content Publisher → Product Lister → Final QA Manager.

## Project tools

RC Rush is one project workspace and includes Storefront, Products, Cart, Checkout, COD/Bank Transfer, Orders, Track Order and payment settings.

## Seed workspace

Stored in browser `localStorage` under key `cc_data_v8`. Clearing site data resets to an agency workspace with 5 local-only business projects, 15 fully trained software agents, local previews, reports, chat, approvals and project workspaces. Vercel links are added only after final approval. For real production use, connect a proper backend/database and real auth.

## Build

```powershell
npm run build
```
