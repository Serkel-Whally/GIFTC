# GIFTC

**Make every moment unforgettable.**

GIFTC is a guest-first celebration platform. Anyone can create a celebration page without registering or signing in. People can start with free templates, or pay to unlock premium templates and deeper customisation for a specific celebration.

GIFTC supports birthdays, weddings and engagements, graduations, anniversaries, baby showers, Valentine's Day, Christmas and New Year, retirement celebrations, cultural and religious celebrations, memorials and tributes, and custom occasions.

## Product principles

1. **No accounts required.** Creating, editing, purchasing, publishing, and sharing a celebration must not require a user account.
2. **Free to start.** Visitors can create and publish a useful celebration page with a free template.
3. **Pay for premium value.** Premium templates and advanced design controls are clearly previewable, with payment required before premium use is unlocked.
4. **Purchase belongs to the page.** Paid access is an entitlement attached to a celebration, not a user profile or subscription account.
5. **Every occasion belongs.** The experience is occasion-led, not birthday-only. Each occasion can have suitable templates, fields, content blocks, and optional tools.
6. **Mobile-first sharing.** Every published page has a memorable public URL and is designed to look great when opened from messaging apps.

## Free and premium experience

### Free celebration

- A selection of free templates for every major occasion category
- Essential customisation: celebrant or event name, date, message, basic colour choice, and selected photos where supported
- Core blocks such as introduction, event details, wishes/guestbook, and sharing
- A GIFTC-hosted public link
- Basic guestbook moderation and page privacy controls

### Premium celebration (one-time unlock)

- Premium template collection
- More control over typography, colour palettes, backgrounds, spacing, layouts, and section order
- More content blocks and richer media options
- Photo galleries, video embeds, music or audio where appropriate
- Advanced event details such as schedules, venue maps, RSVP forms, dress code, gift preferences, and multiple event dates
- More decorative effects, animation styles, and personalised finishing touches
- Optional removal of GIFTC branding, subject to the chosen price tier

Premium access is purchased for an individual celebration. Do not describe customers as permanent “paid users” unless a future subscription product is deliberately introduced. A visitor may create several free pages and purchase premium access only for the page that needs it.

## Guest-first creation and payment flow

1. Visitor chooses an occasion (birthday, wedding, graduation, etc.).
2. Visitor browses free and premium templates with live previews and clear feature comparisons.
3. Visitor selects a free template and continues directly to the editor, or selects a premium template and can preview it before checkout.
4. The editor saves a draft using a random, unguessable celebration ID and a secure edit token. No account or password is created.
5. For a premium template, visitor pays through the checkout provider. The server verifies the payment before marking that celebration's premium entitlement as active. Never unlock premium features based only on a browser success redirect.
6. Visitor customises the page, previews it, and publishes it.
7. GIFTC displays a public share URL and provides a private edit/recovery link. The edit link is a secret credential: show it clearly, encourage the visitor to save it, and provide a secure recovery option such as email magic link or order-reference recovery without creating an account.
8. Guests can view and interact with the public page according to its settings without signing in.

## Occasion catalogue

- Birthdays
- Weddings and engagements
- Graduations
- Anniversaries
- Baby showers
- Valentine's Day
- Christmas and New Year
- Retirement celebrations
- Cultural and religious celebrations
- Memorials and tributes
- Custom occasions

Each category should support its own recommended templates, prompts, optional content blocks, and sensible defaults. For example, weddings need RSVP and event schedules; graduations can feature achievements and photos; memorials need tribute messages and careful privacy controls.

## Planned architecture

- Next.js App Router, React 19, TypeScript, Tailwind CSS
- Supabase Postgres and Storage for celebration content and media (not account-centric auth)
- Server-generated opaque celebration IDs and high-entropy edit tokens; store only token hashes
- Server-side template catalogue and page-scoped entitlements
- Payment provider integration with signed webhooks and server-side payment verification
- Zod validation for editor inputs and server actions/API routes
- Rate limiting, spam protection, guestbook moderation, upload validation, and abuse reporting
- Open Graph metadata and social preview images for public celebration URLs
- Email delivery for receipts, edit-link recovery, and important page notifications

### Core data model

- `occasions`: occasion categories and configuration
- `templates`: template catalogue, free/premium tier, supported occasions, editable controls
- `celebrations`: page ID, occasion, template, content, publication state, privacy settings, timestamps
- `celebration_access`: hashed edit token, expiry/rotation metadata, access scope
- `payments`: provider reference, amount, currency, status, webhook verification details
- `entitlements`: celebration ID, unlocked template/features, payment reference, status
- `guestbook_entries`: celebration ID, sender display name, message, moderation status
- `media_assets`: celebration ID, storage path, file metadata, moderation status

Do not store card details. Let the payment provider handle payment data. Do not put edit tokens or payment secrets in public page data, analytics, logs, or share URLs.

## Product roadmap

1. **Guest-first occasion and template discovery:** occasion directory, template filters, free/premium labels, live previews.
2. **Celebration editor:** guest draft creation, free controls, premium controls, autosave, preview, and publish.
3. **Payments and entitlements:** one-time page unlocks, checkout, signed webhooks, idempotency, receipts, failed-payment handling, and refunds.
4. **Public celebration pages:** occasion-specific layouts, social previews, share links, privacy settings, guestbook, RSVP where relevant.
5. **No-account edit recovery:** private edit links, secure email recovery, link rotation, and clear lost-link support.
6. **Operations and trust:** admin template management, moderation tools, spam prevention, upload safety, audit logs, analytics, and support workflows.
7. **Growth:** more occasion packs, localisation, optional custom domains, print-ready keepsakes, and additional payment methods.

## Important product and security rules

- A premium template may be previewed, but premium use and premium-only controls remain locked until a verified payment is recorded.
- Payment must be verified on the server using provider webhooks or a server-side verification API. Use idempotency to prevent duplicate unlocks.
- Store a page-level entitlement so the visitor can return to the same celebration without an account.
- Keep the public view token separate from the private edit token.
- Make edit links revocable and recoverable. Anyone holding an edit link can potentially change the page.
- Provide clear expiry, retention, deletion, refund, and privacy policies before launch.
- Never require a guestbook visitor or RSVP respondent to create a GIFTC account.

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

## Current implementation status

The repository now contains the first guest-first product slice:

- Multi-occasion catalogue covering birthdays, weddings and engagements, graduations, anniversaries, baby showers, Valentine's Day, Christmas and New Year, retirement, cultural and religious celebrations, memorials, and custom occasions.
- Occasion-specific free and premium template catalogue.
- Template marketplace pages with feature previews and clear free/premium labels.
- Guest-first celebration builder with occasion selection, free-template selection, personal details, theme choices, and live preview.
- Browser-local draft saving and a prototype public celebration page with a local guestbook.
- Premium checkout preview that clearly states payments are not enabled yet.
- Homepage redesigned around the no-account free/premium model.
- Removed account-first login and dashboard routes.

**Prototype limitations:** drafts and guestbook entries are currently stored in the visitor's browser localStorage. They are not yet stored in a shared database, so public links will not work across different devices or browsers. The edit link is a demonstration and is not yet protected by server-side token verification. Premium checkout is not connected to a payment provider, and no premium entitlement can be granted yet.

Before public launch, implement cloud persistence, server-generated edit credentials, verified payment webhooks, premium entitlements, media storage, email-based edit-link recovery, rate limiting, moderation, and privacy/retention controls. Do not treat browser-local storage or a client-side success state as production security.

## Environment variables

Document provider keys in `.env.example` when integrations are implemented. Never commit real secrets.
