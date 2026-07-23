# Products App

A Next.js products catalogue built with the App Router, styled-components, and the [DummyJSON Products API](https://dummyjson.com/docs/products).

**Live site:** [products-app-virid.vercel.app](https://products-app-virid.vercel.app/)

## Features

- Home, products catalogue, product details, and cart
- Server-rendered pages with search and pagination
- Client-side cart stored in `localStorage`

## Deployment

This app is deployed on [Vercel](https://vercel.com) with no environment variables.

- **Production:** [products-app-virid.vercel.app](https://products-app-virid.vercel.app/)
- **Repository:** [github.com/koryun2/Products-App](https://github.com/koryun2/Products-App)

Pushes to `main` trigger automatic redeploys. Vercel uses the default Next.js settings (`npm install`, `npm run build`).

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — run the production server
- `npm run lint` — run ESLint

## Stack

Next.js, React, TypeScript, styled-components

## Notes

- Product data comes from `https://dummyjson.com` at runtime.
- No API keys or `.env` values are required for deployment.
