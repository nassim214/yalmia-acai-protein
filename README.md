# YALMIA — De La Vu Açaí Protein

RTL conversion landing page for **YALMIA**, a Moroccan hair-care brand selling De La Vu Açaí Amazon Fruits treatment in **120ml** (180 DH) and **1L / 1000ml** (700 DH). Cash on delivery, WhatsApp follow-up, and order confirmation by phone.

Live stack: **Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Prisma / PostgreSQL**

## Portfolio summary

High-converting e-commerce landing (not a full catalog). One page, Arabic RTL, product gallery, size selection, Instagram reels, lead form with server-side validation, and COD checkout intent.

**Role:** frontend + product UX, Next.js App Router, server actions, conversion layout, RTL typography.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 App Router |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 3, CSS Modules for editorial sections |
| Motion | Framer Motion (scroll reveals) |
| Icons | Lucide React |
| Fonts | Cairo, IBM Plex Sans Arabic, Alexandria (Google Fonts) |
| Forms | React `useActionState` + Next.js Server Actions |
| Validation | Zod |
| Database | Prisma 6 + PostgreSQL (`Lead` model) |
| Media | Local product photography + HTML5 reels; Cloudinary client ready |
| Deploy | Netlify (`netlify.toml`, Node 20) |

## Features

- Full **RTL** experience (`lang="ar"`, `dir="rtl"`) for Morocco
- Product gallery with **1L bottle** and **120ml sachet** photos
- Size switcher synced across gallery, prices, and order form
- Lead capture: name, phone, city, address, size — Zod-validated on the server
- Orders persist to Postgres when `DATABASE_URL` is set; otherwise logged and still confirmed to the customer
- Sticky mobile CTA, WhatsApp floating button
- Instagram reels carousel (`autoplay` / muted / `playsInline`)
- SEO metadata + JSON-LD `Product` schema
- COD / 24–48h delivery messaging

## Architecture

```
app/                 # App Router (layout, page, server actions)
components/          # Landing sections, product UI, form
lib/                 # Prisma client, Cloudinary, helpers
prisma/schema.prisma # Lead: name, phone, city, address, service, source
public/images        # Product and campaign assets
public/videos        # Instagram-style reels
```

Conversion flow: **browse → pick size → sticky “order now” → form → server action → optional Prisma insert → WhatsApp / phone confirmation.**

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the next free port).

Optional `.env`:

```
DATABASE_URL=postgresql://...
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

```bash
npx prisma generate
# npm run build
```

## Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run prisma:generate` | Generate Prisma Client |
