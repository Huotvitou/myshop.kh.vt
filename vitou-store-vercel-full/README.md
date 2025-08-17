# Vitou Store (Vercel + MongoDB Atlas)

Next.js + Tailwind + MongoDB Atlas + API Routes + Admin Panel + Sample Data.

## Local Dev
```bash
cp .env.example .env.local
npm install
npm run dev
```

## Deploy to Vercel
- Add Env:
  - `MONGODB_URI`
  - `JWT_SECRET`
  - `ADMIN_EMAIL`
  - `ADMIN_PASSWORD`
  - `NEXT_PUBLIC_TELEGRAM` (e.g., https://t.me/Vitouhuot)

## Admin
- Visit `/admin/login` with the credentials above.

## Sample Data
- First call to `/api/products` auto-seeds 20 products and 5 hot items.
