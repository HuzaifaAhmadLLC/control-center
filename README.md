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

Seed logins: `owner` / `ChangeMeNow!123`, `admin` / `Admin@123`, agents: `ayesha`, `ali`, `sana` / `Agent@123`. Change passwords from **Settings → Change My Password**.

## Modules

**Team**
- **Agents** — add agents, assign stores/projects, set specialty and status, track tasks/rating
- **Users & Roles** — team accounts, roles, enable/disable, password reset
- **Websites & Projects** — every website, linked to a store and assigned agents, with status/phase

**Stores** (switch active store from the header)
- **All Stores** — multiple storefronts with product/order/revenue/agent summary
- **Storefront** — catalog, categories, search, sort, product details
- **Products** — per-store catalog CRUD
- **Cart / Checkout** — cart management, delivery details, COD or Bank Transfer
- **Orders** — cross-store order list, filters, status updates, JSON export, details
- **Track Order** — order lookup by ID

**System**
- **Settings** — per-store contact and payment settings (COD, bank account, IBAN, WhatsApp)
- **Activity Log** — action trail across stores, agents, projects and orders

## Data

Stored in browser `localStorage` under `cc_data_v2`. Clearing site data resets to seed data (3 stores, 3 agents, 4 projects, 12 products). For real production use, connect a proper backend/database and real auth.

## Build

```powershell
npm run build
```
