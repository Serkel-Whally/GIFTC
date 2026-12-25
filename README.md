# GIFTC

**Make every moment unforgettable.**

GIFTC is a celebration-page platform where people can create beautiful, personalised pages for birthdays and other milestones, then share them with friends and family.

## Tech stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React
- Sonner notifications
- Framer Motion (for upcoming motion experiences)
- React Hook Form + Zod (for upcoming forms)
- Zustand (for upcoming client state)

## Getting started

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript checks

## Current experience

- Responsive GIFTC marketing and landing page
- Birthday page visual preview
- Interactive sample birthday wishes (client-side demo state)
- Responsive mobile navigation
- Celebration feature and gift idea sections

## Product roadmap

1. Authentication and user profiles (Supabase)
2. User dashboard and celebration management
3. Visual celebration-page builder and themes
4. Image uploads and public share links
5. Guestbook wishes with moderation and privacy controls
6. Gift registry and payment integrations
7. Admin tools, analytics, and production hardening

## Environment variables

Supabase and email/payment integrations are not connected yet. When they are added, document required keys in `.env.example`. Never commit real secrets.

## Project status

The current landing page is a front-end foundation. The page builder, authentication, persistence, and real gift payments are roadmap items and are not represented as working backend features yet.
