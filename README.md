# Control Center — Team, Stores & Projects

Unified Owner/Admin/Agent control center for running multiple ecommerce stores and client websites. Built with Next.js 15, TypeScript and Tailwind. All data is client-side (`localStorage`), so it deploys to Vercel without a database.

## Run locally

```powershell
cd "C:\Users\HM Traders\Desktop\Website Creation automation 1\Control Center"
npm run dev
```

Open: http://localhost:3010

## Roles

- **Owner** — full access to stores, agents, projects, users and settings
- **Admin** — same as Owner, except owner-account protections
- **Agent** — sees only the stores and projects assigned to them

Owner login: `owner` / `ChangeMeNow!123`. Admin login: `admin` / `Admin@123`. Agents are operational profiles managed from the **Agents** page; they are not separate login members. Change passwords from **Settings → Change My Password**.

## Modules

**Team**
- **Agents** — add agents, assign stores/projects, set specialty and status, track tasks/rating
- **Users & Roles** — the admin member account and account security
- **Websites & Projects** — RC Rush website, linked to the store and assigned agents

**Stores** (switch active store from the header)
- **All Stores** — RC Rush storefront with product/order/revenue/agent summary
- **Storefront** — catalog, categories, search, sort, product details
- **Products** — per-store catalog CRUD
- **Cart / Checkout** — cart management, delivery details, COD or Bank Transfer
- **Orders** — cross-store order list, filters, status updates, JSON export, details
- **Track Order** — order lookup by ID

**System**
- **Settings** — per-store contact and payment settings (COD, bank account, IBAN, WhatsApp)
- **Activity Log** — action trail across stores, agents, projects and orders

## Data

Stored in browser `localStorage` under `cc_data_v5`. Clearing site data resets to seed data (1 store, 3 agents, 1 project, 8 products). For real production use, connect a proper backend/database and real auth.

## Build

```powershell
npm run build
```
