# TRAVORA

> **Discover more. Travel better.**

TRAVORA is an international-ready luxury travel and tour marketplace connecting discerning travellers with verified boutique operators, curated destinations, and AI-assisted trip planning.

---

## Brand Identity

| Token | Hex | Usage |
|---|---|---|
| Primary Background | `#0B1424` | Page canvas |
| Secondary Navy | `#14243A` | Panels, cards, navbar |
| Champagne Gold | `#D8BD83` | Accents, CTAs, highlights |
| Ivory | `#F5F2EA` | Primary typography |
| Tagline | — | Discover more. Travel better. |

---

## Product Vision (Three Connected Experiences)

1. **Traveller Platform** — Destination discovery, tour exploration, booking requests, personal dashboard, and AI trip planning.
2. **Travel Operator Dashboard** — Company profiles, tour management, pricing, availability, booking management, and customer communication.
3. **Admin Dashboard** — Operator verification, platform oversight, user management, tour moderation, and reporting.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 + custom luxury design tokens
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Backend / Auth / Storage:** Supabase (PostgreSQL, Auth, Storage, RLS)
- **Version Control:** Git & GitHub
- **Deployment:** Vercel

---

## Project Structure

```text
travora/
├── docs/
│   ├── architecture.md
│   └── day-1-report.md
├── public/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── lib/
│       └── supabase/
│           ├── client.ts
│           └── server.ts
├── supabase/
│   └── schema.sql
├── .env.local              # Local secrets (ignored by Git)
├── next.config.ts
├── package.json
└── tsconfig.json