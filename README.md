# Control Center — RC Rush Pakistan

Unified Owner/Admin dashboard + RC cars ecommerce storefront. Built with Next.js 15, TypeScript and Tailwind. Data is stored client-side (localStorage), so it deploys cleanly to Vercel without a database.

## Run locally

```powershell
cd "C:\Users\HM Traders\Desktop\Website Creation automation 1\Control Center"
npm run dev
```

Open: http://localhost:3010

## Access

- Owner: `owner` / `ChangeMeNow!123`
- Admin: `admin` / `Admin@123`

Passwords can be changed from **Settings → Change My Password**.

## Modules

- **Overview** — projects, orders, revenue, products, team, cart stats
- **Projects** — project workspace list/create/delete
- **Users & Roles** — team accounts, roles, enable/disable, password reset (Owner/Admin)
- **Storefront** — RC car catalog, categories, search, sort, product details
- **Products** — catalog CRUD
- **Cart / Checkout** — cart management, delivery details, COD or Bank Transfer
- **Orders** — order list, filters, status updates, export JSON, order details
- **Track Order** — order status lookup by ID
- **Settings** — store details, payment settings, password change
- **Activity Log** — auditable action trail

## Market focus

- RC cars only (off-road, drift/racing, monster trucks, stunt)
- Pakistan market (PKR pricing, nationwide delivery)
- Payments: **Cash on Delivery** and **Bank Transfer**

## Data

All state lives in browser `localStorage` under key `cc_data_v1`. Clearing site data resets to seed data. For production, replace with a proper backend/database and real auth.

## Build

```powershell
npm run build
```
