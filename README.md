# Maison Lune

A premium, mobile-first salon booking experience built with React, Vite, Tailwind CSS, Framer Motion, and React Router.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production

```bash
npm run build
npm run preview
```

The included `vercel.json` provides SPA route rewrites for Vercel.

## Demo behavior

- Bookings, status changes, and occupied slots are persisted in browser local storage.
- The owner dashboard is available at `/admin`.
- Customer booking is available at `/book`.
- Replace the local-storage data layer with your preferred API/database for a live multi-user deployment.
