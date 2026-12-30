# YALMIA | De La Vu Açaí Protein

Technical project brief for development, deployment, portfolio presentation, and the GitHub repository.

## Project overview

YALMIA is a single-page, Arabic RTL product landing page for De La Vu Açaí Amazon Fruits hair treatment. It presents two sizes, lets visitors choose a product and quantity, and collects cash-on-delivery order requests. The experience is aimed at customers in Morocco and uses Moroccan dirhams (DH).

This is a conversion-focused landing page, not a complete e-commerce platform: there is no payment gateway, customer account, order-management dashboard, or inventory system in this codebase.

## Product options

| Option | Price | Product image |
| --- | ---: | --- |
| 120 ml | 180 DH | `public/images/product-sachet-120ml.jpg` |
| 1 L / 1000 ml | 700 DH | `public/images/product-bottle-1l.webp` |

Product values are defined in `components/product-options.ts` and reused by the product UI.

## Main features

- Arabic page metadata and right-to-left document layout.
- Responsive product and campaign sections with local images and video reels.
- Product size selection, quantity controls, displayed pricing, and links to the order form.
- Cash-on-delivery messaging and an order request form.
- Server Action validates name, phone, city, address, and selected size with Zod.
- Optional PostgreSQL persistence through Prisma. When `DATABASE_URL` is absent, submissions are logged by the server and the form still returns a success message.
- Open Graph metadata and a configured product image. Set the real site URL in `app/layout.tsx` before production so `metadataBase` does not use its placeholder domain.

The current order flow does not send WhatsApp messages or perform an online payment. The Cloudinary client helper exists, but the current product and reel assets are served from `public/`.

## Technology

- Next.js 15 App Router and React 19
- TypeScript
- Tailwind CSS 3 and CSS Modules
- Framer Motion, GSAP, and Lucide React dependencies
- Zod validation
- Prisma 6 with PostgreSQL as an optional lead store
- Local images and MP4 reels

## Repository map

```text
app/
  actions.ts             Server-side order validation and optional persistence
  globals.css            Global styles
  layout.tsx             Arabic RTL shell, fonts, viewport, and metadata
  page.tsx               Landing page entry point
components/
  landing-experience.tsx Page composition
  product-options.ts     Product size and price configuration
  *.tsx                  Product, editorial, and reels sections
  *.module.css           Component-specific styles
  ui/                    Reusable UI elements
lib/
  prisma.ts              Prisma client singleton
  cloudinary.ts          Cloudinary client configuration helper
  utils.ts               Shared UI utilities
prisma/
  schema.prisma          PostgreSQL Lead model
public/
  images/                Product and campaign image assets
  videos/                Local reels
```

## Order data and database

The `Lead` model in `prisma/schema.prisma` stores `name`, `phone`, `city`, `address`, `service`, `source`, and `createdAt`. The form's `service` value is either `120ml` or `1000ml`.

Set `DATABASE_URL` to a reachable PostgreSQL connection string to persist leads. For a new database, apply the current Prisma schema with:

```bash
npx prisma db push
```

The current form action has a fallback that logs validated form data when the database is not configured or a database insert fails. That behavior is useful for a demo, but production order collection should be tested with a working database and server logs should not be treated as a durable order system.

## Local development

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. If that port is occupied, Next.js starts on another available port and prints the address in the terminal.

Useful scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run prisma:generate` | Generate Prisma Client from the checked-in schema |
| `npm run lint` | Run the configured Next.js lint command |

## Environment variables

Create `.env` locally or configure variables in the hosting provider. Do not commit credentials.

```dotenv
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
```

`DATABASE_URL` is needed for database-backed lead storage. Cloudinary variables are for the existing helper and are not required to serve the current local assets.

## Vercel deployment

1. Set the Vercel project Root Directory to the repository folder containing `package.json` and `prisma/schema.prisma`.
2. Keep the install/build commands at their defaults, or use `npm install` and `npm run build`.
3. Add `DATABASE_URL` in Vercel if deployed orders should persist to PostgreSQL.
4. Ensure `prisma/schema.prisma` is committed and included in the exact Git commit Vercel builds. The `postinstall` and `prisma:generate` scripts explicitly point Prisma at `./prisma/schema.prisma`.
5. Redeploy a commit that contains both the schema and the explicit Prisma configuration in `package.json`.

The reported Vercel failure says the schema was absent from its build checkout. An explicit schema path fixes ambiguous schema discovery, but cannot supply a file missing from the deployed commit or from the configured Root Directory. Check those two settings if the same error persists.

`netlify.toml` is also present for Netlify deployments; it sets Node 20 and runs `npm run build`.

## Portfolio text

### Short portfolio description

Designed and built YALMIA, an Arabic RTL product landing page for a Moroccan hair-care product. The page combines responsive product storytelling, size and quantity selection, local campaign media, and a validated cash-on-delivery order form. Built with Next.js, React, TypeScript, Tailwind CSS, Zod, and optional Prisma/PostgreSQL lead storage.

### Suggested portfolio highlights

- Built a responsive RTL interface for an Arabic-speaking Moroccan audience.
- Connected product selection and pricing to a server-validated order form.
- Added optional lead persistence with Prisma and PostgreSQL.
- Prepared the project for deployment on Vercel and Netlify.

Only claim payment processing, WhatsApp automation, production order management, or a live database integration if those capabilities are added and verified separately.

## GitHub repository text

### Repository description

Arabic RTL product landing page for YALMIA De La Vu Açaí hair treatment, built with Next.js, React, TypeScript, Tailwind CSS, and optional Prisma/PostgreSQL lead capture.

### Suggested topics

`nextjs` `react` `typescript` `tailwindcss` `prisma` `postgresql` `rtl` `arabic` `landing-page` `ecommerce`

## Before presenting or launching

- Replace the placeholder `metadataBase` URL in `app/layout.tsx` with the deployed site URL.
- Confirm product names, prices, delivery claims, and imagery are approved and current.
- Configure and verify PostgreSQL if order requests must be retained.
- Review README claims against implemented behavior; use this file as the technical reference.
