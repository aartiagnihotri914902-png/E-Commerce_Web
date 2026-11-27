# Vandor Luxe Market

A professional, responsive e-commerce storefront built with Next.js, React, TypeScript, Tailwind CSS, Prisma, PostgreSQL, and Zod.

## Features

- Premium responsive storefront and product catalog
- Live product search, sorting, filtering, and pagination
- Product detail pages and stock information
- Persistent shopping cart with quantity controls
- Guided demo checkout flow
- Authentication APIs for registration, login, and logout
- Protected cart APIs with server-side stock validation
- Prisma/PostgreSQL data model for users, products, orders, payments, reviews, coupons, and wishlists
- Graceful catalog demo mode when no database is configured
- Accessible controls, loading states, empty states, and mobile navigation

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Prisma 5
- PostgreSQL
- Zod
- bcryptjs and JSON Web Tokens
- Framer Motion

## Getting Started

### Requirements

- Node.js 18 or newer
- npm
- PostgreSQL for database-backed features

### Installation

```bash
npm install
cp .env.example .env
```

Set `DATABASE_URL` and `JWT_SECRET` in `.env`. Generate a strong JWT secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Initialize Prisma:

```bash
npx prisma generate
npx prisma db push
npm run prisma:seed
npm run dev
```

Open `http://localhost:3000`.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production server |
| `npm run lint` | Run Next.js ESLint |
| `npm test` | Run Jest tests |
| `npm run prisma:generate` | Generate the Prisma client |
| `npm run prisma:migrate` | Create and apply a development migration |
| `npm run prisma:seed` | Seed the demo admin account and categories |

## Project Structure

```text
src/
  app/                  Next.js App Router pages
  components/           Shared storefront components
  data/                 Local demo catalog data
  lib/                  Authentication, Prisma, API, and validation helpers
  pages/api/            REST API routes
prisma/
  schema.prisma         Database models and relations
  seed.ts               Development seed script
```

## Demo Mode

The storefront includes a built-in product catalog and can run without PostgreSQL. Database-backed authentication and server-side cart APIs require a valid `DATABASE_URL` and `JWT_SECRET`.

The default demo admin account created by the seed script is:

- Email: `admin@vandor.local`
- Password: `ChangeMe123!`

Change or remove the demo credentials before deploying.

## Deployment

Set `DATABASE_URL`, `JWT_SECRET`, and `APP_URL` as environment variables. Run `npx prisma generate` and `npx prisma db push` or apply migrations during deployment, then run `npm run build`.

## Security

- Never commit `.env` or real credentials
- Use a unique random `JWT_SECRET` in production
- Set HTTPS in production and keep authentication cookies secure
- Replace demo checkout with a verified Stripe or payment-provider workflow
- Apply production database backup and monitoring policies
