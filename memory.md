# Project memory

## Product intent & audience

- **DRIVEPOINT**: full responsive single-page site for a modern auto service, in Russian.
- Audience: car owners seeking professional maintenance/repair; commercial, conversion-oriented feel.
- Sections: hero with car photo + promo badge «Диагностика в подарок»; 6 photo service cards; 3 pricing cards (now DB-driven); advantages with workshop photo + «12 лет» badge; booking form (only form); contacts + footer.
- `/admin` section added: Supabase Auth email/password login, two tabs — «Заявки» (leads table) and «Услуги и цены» (services CRUD, ordering, visibility toggle).
- No router package; App resolves path manually to render admin vs landing.

## Brand personality & voice

- Modern, dynamic, professional; customer-centric («Твой автомобиль заслуживает лучшего»).
- Honest about placeholder nature: prices labeled «учебные и примерные», contacts marked «тестовые данные».
- Russian throughout: copy, validation/error messages, meta, `lang` tag.

## Visual design & UX direction

- Palette: graphite #17191D background, white, bright orange #FF6B2C accent; bold, non-templatized design.
- Large expressive typography; Cyrillic-capable fonts required.
- Scroll-reveal animations, hover interactions, card-based layouts.
- Form UX: fields — имя, телефон, марка авто, услуга, дата (past dates blocked); Russian inline validation; submit disabled with spinner during send; success screen «Заявка отправлена!» with reset; red error message advising retry or phone call.
- Other CTAs anchor-link to the booking form; smooth-scroll navigation; responsive desktop/tablet/mobile.

## Decisions, constraints & rationale

- Vite + React + TypeScript + Tailwind, components in `src/components/` via `@/` alias, one file per section.
- **Supabase integrated** (project URL `qzvzwsijijiqmzvqoxeul.supabase.co`; user-supplied publishable key stored in code but kept out of memory — treat as user-managed secret):
  - Tables: `services` (id, title, description, price, category, sort_order, is_active, created_at), `leads` (id, name, phone, service, comment, created_at); seeded with 6 Drivepoint services.
  - RLS: public read of active services (`is_active = true`) + public insert into leads; SELECT on leads and services INSERT/UPDATE/DELETE restricted to `authenticated`; grants narrowed to minimum.
  - Admin users created manually in Supabase Studio (Authentication → Users); no self-signup on login page — intentional security measure.
- Services/prices on landing load from `services` table via a client + types + hook; graceful fallback to a stored static list if DB is unavailable.
- Booking form triple-channel submit: Telegram Bot API (primary, drives success UX) + Supabase `leads` insert + Web3Forms email (backup). Telegram success clears form and shows success screen; failures in Supabase/Web3Forms don't block it.
- Telegram message HTML-escaped, formatted in Russian; Web3Forms payload Russian-labeled.
- Known risk (communicated): bot token exposed in public client-side code; recommended server-side proxy; user may request later.
- Images self-hosted: 9 photos in `public/images/`, local paths only (e.g. `/images/hero-car.jpg`).
- No paid services, no extra UI/theme packages beyond lucide-react (per `.bolt/prompt`).
- Build + `tsc` must pass; beware brace syntax in localized string objects (past errors).
- Single-page anchor navigation for the landing; `/admin` handled via manual path check (no routing library).

## Open questions & assumptions

- Telegram delivery not yet confirmed by a real test send; Web3Forms email delivery with Russian-labeled payload also unconfirmed.
- Supabase `leads` insert confirmed working? Not yet verified end-to-end with a real submission.
- Domain binding / spam protection for Web3Forms recommended, not confirmed done.
- Whether to replace exposed bot token with a server-side proxy before production — offered to user, no decision yet.
- Supabase publishable key is public-by-design (fine for frontend), but admin Auth emails/passwords depend on user completing admin user creation in Studio — not yet confirmed done.
- All contacts, stats, social links remain placeholders pending real content (prices now DB-managed but seeded values still «примерные»).
- Web3Forms free tier limits not discussed — may matter in production.