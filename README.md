# Sakshi Portfolio Clone (Next.js)

This implementation provides a route-level runtime proxy that serves `https://sakshiguides.framer.website` through a Next.js app so the rendered result stays visually identical to the source site across pages, animations, and interactions.

## Tech Stack

- Next.js (App Router)
- TypeScript

## Project Structure

- `app/layout.tsx` – root HTML shell
- `app/globals.css` – base reset styles
- `app/route.ts` – root-path reverse proxy handler
- `app/[...path]/route.ts` – catch-all reverse proxy handler

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000`

> Note: If your local environment blocks outbound network access, proxied pages may fail locally.

## Production Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import it in Vercel.
3. Keep default build settings (`next build`).
4. Deploy.

Because Vercel runtime has normal outbound network access, the proxy route can fetch the Framer origin and serve all mirrored paths.
