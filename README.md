# Shoe Co — Retail POS

Structure for a shoe retail management system using **Next.js**, **Express**, and **MongoDB**.

Screens will be added after this skeleton. Current pages are module placeholders.

## Stack

- **Client:** Next.js (App Router) + TypeScript + Tailwind
- **Server:** Express + TypeScript
- **Database:** MongoDB via Mongoose

## Folder structure

```
shoe co/
  client/                 Vercel project root (Next.js + API)
    api/                  Express on Vercel serverless (`/api/*`)
    server/               Express API source (local dev + serverless import)
    src/app/(auth)/       Login
    src/app/(app)/        POS modules
    src/components/       Layout and shared UI
    src/lib/              API client and navigation
```

## Modules mapped from the feature list

| Area | Client routes | API prefixes |
| --- | --- | --- |
| Dashboard | `/dashboard` | `/api/dashboard` |
| POS and sales | `/pos`, `/pos/held`, `/sales` | `/api/pos`, `/api/sales`, `/api/held-sales`, `/api/installments` |
| Barcodes | POS scan | `/api/barcodes`, `/api/pos/barcode-lookup` |
| Cash register | `/cash` | `/api/cash-registers`, `/api/cash-transactions` |
| Products and inventory | `/products`, `/categories`, `/inventory/*` | `/api/products`, `/api/inventory`, `/api/batches`, `/api/serials` |
| Purchases and suppliers | `/purchases`, `/suppliers` | `/api/purchase-orders`, `/api/purchase-returns`, `/api/suppliers` |
| Discounts | `/settings` | `/api/discount-policies` |
| Customers | `/customers` | `/api/customers`, `/api/ledgers` |
| Staff | `/staff` | `/api/users` |
| Branches | `/branches`, `/inventory/transfers` | `/api/branches`, `/api/terminals`, `/api/stock-transfers` |
| SMS | `/marketing` | `/api/sms-templates`, `/api/sms-logs` |
| Reports | `/reports` | `/api/reports/*` |
| Settings and backup | `/settings` | `/api/settings`, `/api/backups`, `/api/invoice-templates` |

## Setup

1. Install MongoDB and keep it running locally.
2. Copy env files:

```bash
cp client/server/.env.example client/server/.env
cp client/.env.example client/.env.local
```

3. Install dependencies (already installed if you just scaffolded):

```bash
npm run install:all
```

4. Start the API and the Next.js app in two terminals:

```bash
npm run dev:server
npm run dev:client
```

- App: http://localhost:3000
- API health: http://localhost:5000/api/health

Most API routes currently return `501` until each feature is implemented. Protected routes expect a Bearer token once login is built.

## GitHub

1. Create a new repository on GitHub (empty — no README license if you already have one locally).
2. From the project root:

```bash
git add .
git commit -m "Initial Shoe Co POS app"
git branch -M main
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

Secrets stay out of git: `client/server/.env`, `client/.env.local`, and `node_modules` are ignored via `.gitignore`. Commit only the `*.env.example` files.

## Vercel (one project — UI + API)

1. [Import the GitHub repo](https://vercel.com/new).
2. **Root Directory:** `client` (required).
3. **Framework:** Next.js (default). Do **not** override Install/Build with `--prefix client`; use the defaults from `client/package.json`.
4. **Environment variables** (Production and Preview):

| Name | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Auth signing secret |
| `CLIENT_ORIGIN` | Optional; your custom domain (`https://shop.example.com`). Preview `*.vercel.app` origins are allowed automatically. |
| `NEXT_PUBLIC_API_URL` | Optional locally; **leave unset on Vercel** so the browser uses same-origin `/api`. |

5. Deploy. The Next.js app is served at `/`, and Express runs as `client/api/index.ts` behind `/api/*` (see `client/vercel.json`).

Build from your machine:

```bash
npm run build
```

## Shoe-specific catalog fields

Products support size and color variants, barcodes, pictures, retail price, box quantity, kits, batches, serials, and expiry so the generic retail POS list can fit a footwear store.
