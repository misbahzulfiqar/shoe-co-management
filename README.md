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
  client/                 Next.js app
    src/app/(auth)/       Login
    src/app/(app)/        POS modules
    src/components/       Layout and shared UI
    src/lib/              API client and navigation
    src/types/            Shared frontend types
  server/                 Express API
    src/config/           Env and MongoDB
    src/models/           Mongoose schemas
    src/routes/           API routes
    src/controllers/      Request handlers
    src/middleware/       Auth, RBAC, errors
    src/services/         Business logic (to implement)
    src/validators/       Request validation (to implement)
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
cp server/.env.example server/.env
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

Secrets stay out of git: `server/.env`, `client/.env.local`, and `node_modules` are ignored via `.gitignore`. Commit only the `*.env.example` files.

## Vercel (frontend)

Deploy the **Next.js app** in `client/`. The Express API in `server/` is a long-running Node process and is best hosted separately (Railway, Render, Fly.io, a VPS, etc.), not on Vercel’s default Next.js project.

### Option A — Root Directory `client` (recommended)

1. [Import the GitHub repo](https://vercel.com/new) into Vercel.
2. **Root Directory:** set to `client` and confirm.
3. **Framework preset:** Next.js (auto-detected).
4. **Environment variables** (Production and Preview):

| Name | Example |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | `https://your-api-host.example.com/api` |

5. Deploy. Production builds run `next build`; previews run on every push.

### Option B — Repository root

Leave **Root Directory** empty. Root `vercel.json` runs install/build under `client/`. You can also build locally from the repo root:

```bash
npm run build
```

### After the API is deployed

On the **server** host, set `CLIENT_ORIGIN` to your Vercel URL (e.g. `https://your-app.vercel.app`) so CORS allows the browser client.

## Shoe-specific catalog fields

Products support size and color variants, barcodes, pictures, retail price, box quantity, kits, batches, serials, and expiry so the generic retail POS list can fit a footwear store.
