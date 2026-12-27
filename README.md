# NekoStore

Starter storefront built with Next.js 14, TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in https://vercel.com/new.
3. Keep the default Next.js build settings.
4. Deploy.

## Current status

- Responsive storefront and demo catalog: included.
- Search, category filters and client-side cart: included.
- Checkout/payment: intentionally disabled.
- Database, authentication and admin panel: not configured yet.
- Sherdrop API: not connected; no API key is required for this stage.

## Next integration stage

Before connecting a supplier, confirm the allowed product categories, payment provider, database and order lifecycle. Store all provider credentials in Vercel Environment Variables and call the supplier only from server-side routes. Never expose API keys in browser code.
