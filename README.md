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
- Interactive celebration builder with live theme and message preview
- Shareable celebration route with clear demo-state messaging
- Dashboard workspace preview with celebration cards and summary stats
- Sign-up and login UI with basic client-side validation
- Interactive sample birthday wishes (client-side demo state)
- Responsive navigation and mobile layouts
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

The current application is a front-end MVP foundation. The builder, dashboard, public celebration route, and authentication screens are UI demonstrations; they do not yet persist data or authenticate users. Supabase, image storage, email delivery, guestbook persistence, and real gift payments remain roadmap items and are not represented as working backend features yet.
