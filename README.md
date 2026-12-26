# 겹 GYEOP.

Next.js App Router, TypeScript, Tailwind CSS 4, and Zustand storefront MVP.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The storefront uses the mock catalog in `src/data`, and Zustand persists cart, stock toggles, and demo orders in browser local storage. Checkout is a local demo flow and does not process payments.

Routes: `/`, `/shop`, `/products/[id]`, `/cart`, `/checkout`, and `/admin`.
