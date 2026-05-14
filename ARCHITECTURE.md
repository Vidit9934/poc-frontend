# Architecture

> **This file is maintained automatically by the AI. Do not edit manually unless correcting an error.**

> **Scope:** Frontend-only project. The backend is already deployed externally and its contract is fixed.

---

## Project Description

A proof-of-concept demo UI that lets a US enterprise prospect paste a customer support ticket, click "Triage", and watch the AI process it in real time. The frontend connects to a pre-existing backend at `https://poc-backend-l1if.onrender.com`.

---

## Project

- **Name:** Triage POC Demo
- **Type:** Frontend-only SPA/SSR (Next.js) connecting to an external backend
- **Purpose:** Demonstrate AI-powered ticket classification, sentiment scoring, and reply drafting to US enterprise prospects
- **Target Users:** Directors of Customer Support at mid-to-large US companies (Series B+ SaaS, fintech, e-commerce)
- **Stage:** Proof of concept / demo
- **Repo Layout:** Single frontend repo (backend is separate, already deployed)

---

## Applications

### Frontend
- **Location:** `./` (root of this repo)
- **Kind:** SSR web app (Next.js 15 App Router)
- **Purpose:** Demo UI — input pane for ticket entry, result pane for AI triage output

### Backend (External — do not modify)
- **Location:** Deployed at `https://poc-backend-l1if.onrender.com`
- **Kind:** REST API
- **Purpose:** AI agent that classifies tickets, scores sentiment, retrieves SOPs, and drafts replies

---

## Tech Stack

### Frontend
| Layer | Choice | Version | Notes |
| ----- | ------ | ------- | ----- |
| Language | TypeScript | latest | Strict mode |
| Framework | Next.js | 15 | App Router |
| Styling | Tailwind CSS | 4 | |
| UI Components | shadcn/ui | latest | Built on Radix UI |
| Icons | lucide-react | latest | |
| Fonts | Inter / Geist | — | Via `next/font` |
| Animation | framer-motion | latest | Staggered reveal, skip if `prefers-reduced-motion` |
| Markdown | react-markdown | latest | Render `final_draft` in email-composer card |
| Markdown styling | @tailwindcss/typography | latest | For proper prose rendering |
| Syntax highlight | react-syntax-highlighter | latest | GitHub theme for agent trace JSON |
| Linting | ESLint | default Next config | |

### Tooling
| Layer | Choice | Notes |
| ----- | ------ | ----- |
| Package manager | npm / pnpm | |
| Hosting | Vercel | Free tier |

---

## Dependencies

### Frontend
| Package | Purpose | Added |
| ------- | ------- | ----- |
| next | Framework | initial |
| react | UI library | initial |
| react-dom | DOM renderer | initial |
| typescript | Type safety | initial |
| tailwindcss | Utility-first CSS | initial |
| shadcn/ui | Accessible component library | initial |
| lucide-react | Icons | initial |
| framer-motion | Animation | initial |
| react-markdown | Render final_draft markdown | initial |
| @tailwindcss/typography | Prose styling for markdown | initial |
| react-syntax-highlighter | Syntax-highlighted JSON in agent trace | initial |

---

## File Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout (font, metadata, dark-mode provider)
│   ├── page.tsx            # Home page — hero + two-pane layout
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── InputPane.tsx       # Ticket form + sample chips
│   ├── ResultPane.tsx      # Empty / loading / result states
│   ├── LoadingSteps.tsx    # Staggered fake-progress steps
│   ├── blocks/
│   │   ├── HeadlineSummary.tsx
│   │   ├── DraftedReply.tsx
│   │   ├── SourcesCited.tsx
│   │   ├── AgentTrace.tsx
│   │   └── RawResponse.tsx
│   └── ui/                 # shadcn generated components
├── lib/
│   ├── api.ts              # triage() fetch function + types
│   └── samples.ts          # SAMPLES constant (4 hardcoded tickets)
├── public/
│   └── og.png              # 1200×630 OpenGraph image
├── ARCHITECTURE.md
├── CLAUDE.md
├── FRONTEND_BRIEF.md
├── .env.local              # NEXT_PUBLIC_API_BASE (gitignored)
└── next.config.ts
```

---

## Architecture Overview

```
Browser
  └─► Next.js App Router (Vercel)
        ├── Static shell: Server Components (layout, hero, header, footer)
        └── Interactive UI: Client Components
              ├── InputPane  ── POST /triage ──►  External Backend (Render)
              └── ResultPane ◄── JSON response ──
```

Cold-start: on page load, a fire-and-forget `fetch(API_BASE/health)` warms the Render backend.

---

## API Contract

- **Protocol:** REST + JSON
- **Base URL (dev):** `http://localhost:8000` (if running backend locally)
- **Base URL (prod):** `https://poc-backend-l1if.onrender.com`
- **Versioning strategy:** None (single version, POC)
- **Schema source of truth:** Hand-written below (backend is the authority)

### Endpoints

| Path | Method | Purpose | Request | Response | Auth | FE Callers |
| ---- | ------ | ------- | ------- | -------- | ---- | ---------- |
| `/triage` | POST | Triage a support ticket | `TicketIn` | `TriageResponse` | None | `lib/api.ts → triage()` |
| `/health` | GET | Warm up the backend on page load | — | — | None | `app/page.tsx` (fire-and-forget) |

### Types

```ts
type TicketIn = {
  ticket_id: string;
  customer_email: string;
  subject: string;
  body: string;
};

type ToolCall = { tool: string; input: Record<string, unknown> };
type SopChunk = { id: string; title: string };

type TriageResponse = {
  ticket_id: string;
  processing_ms: number;
  model: string;
  tool_calls: ToolCall[];
  final_draft: string | null;
  classification: 'billing' | 'technical' | 'account' | 'shipping' | 'general' | null;
  sentiment_score: 1 | 2 | 3 | 4 | 5 | null;
  sop_chunks_used: SopChunk[];
  error: string | null;
};
```

### Error Handling (FE strategy)
- Network error → red toast "Couldn't reach the server. Try again."
- HTTP 422 → highlight offending field with validation message
- HTTP 200 + `error` field populated → yellow callout above result blocks (partial response still shown)
- Cold start (>35s) → show "Starting up the engine — first request takes a bit longer..."

---

## Data Models

- **`TicketIn`** — form state, assembled client-side before POST
- **`TriageResponse`** — raw API response, held in `useState`, passed down to result blocks
- No persistent client state (no localStorage, no cookies)

---

## State Ownership

- **Server state:** `TriageResponse` — fetched on demand, held in React `useState` in `ResultPane` (or lifted to `page.tsx`)
- **Client state:** form field values (`subject`, `body`, `customer_email`, `ticket_id`), loading steps progress, dark/light mode preference
- **URL state:** none (single-page demo, no shareable URLs needed)
- **Local persistence:** dark mode preference via `localStorage` (shadcn default)

---

## Auth Flow

None. The demo backend requires no authentication.

---

## Error Contract

- **Error response shape:** `{ detail: string }` for HTTP 4xx/5xx from FastAPI backend
- **HTTP status convention:** 422 for validation errors, 500 for unexpected errors
- **FE handling strategy:** toast for network/5xx, inline field highlight for 422, yellow callout for 200+error
- **Correlation ID:** not implemented (POC)

---

## Key Design Decisions

- **[FE]** Server components for static shell (layout, hero, header, footer); client components only for form + result pane — keeps Lighthouse performance high.
- **[FE]** No global state library (Zustand/Redux) — `useState` is sufficient for this scope.
- **[FE]** Fake-progress loading steps (staggered timeouts) instead of a spinner — latency is 25–40s, a spinner feels broken at 30s.
- **[FE]** `react-markdown` + `@tailwindcss/typography` for `final_draft` — renders markdown safely and looks polished.
- **[FE]** Warm-up fetch to `/health` on page load — mitigates Render free-tier cold start.

---

## Environment Variables

### Frontend
| Variable | Purpose | Required | Default | Public? |
| -------- | ------- | -------- | ------- | ------- |
| `NEXT_PUBLIC_API_BASE` | Backend base URL | Yes | `https://poc-backend-l1if.onrender.com` | Yes (client-visible) |

---

## External Integrations

| Service | Consumed by | Purpose | Auth | Failure Mode |
| ------- | ----------- | ------- | ---- | ------------ |
| Render (backend) | Frontend | AI triage API | None | Toast error; cold-start message if >35s |

---

## Testing Strategy

- **Frontend unit / component:** Vitest + React Testing Library for hooks and pure functions
- **E2E:** Not set up (POC scope)
- **How to run:** `pnpm test` (once configured)

---

## Local Development

- **Prereqs:** Node 20+, pnpm (or npm)
- **First-time setup:** `pnpm install`
- **Run frontend:** `pnpm dev` → `http://localhost:3000`
- **Env file:** copy `.env.local.example` → `.env.local`, set `NEXT_PUBLIC_API_BASE`
- **Backend:** use the deployed Render instance; no local backend needed

---

## Deployment & Infrastructure

- **Frontend hosting:** Vercel (free tier, automatic deploys from `main`)
- **Backend hosting:** Render (external, already deployed — do not modify)
- **Database / storage:** None (stateless demo)
- **CI/CD:** Vercel's built-in GitHub integration
- **Release coupling:** Frontend deploys independently; backend contract is fixed
- **Backward-compat policy:** N/A for POC
- **Secrets management:** Vercel environment variables for `NEXT_PUBLIC_API_BASE`
- **Rollback plan:** Revert commit in GitHub → Vercel auto-redeploys

---

## Technical Debt

- [ ] [FE] No real E2E tests — acceptable for POC
- [ ] [FE] `ticket_id` is client-generated (e.g. `DEMO-${Date.now()}`) — fine for demo

---

## Known Bugs

- [ ]

---

## Out of Scope

- [ ] Authentication / user accounts
- [ ] Persistent ticket history
- [ ] Backend modifications
- [ ] Real "Approve & send" email integration

---

## Changelog

**Scope tags:** `[FE]` frontend · `[CONTRACT]` API/shared types · `[INFRA]` deployment/tooling · `[DOCS]` documentation only

| Date | Scope | Change |
| ---- | ----- | ------ |
| 2026-05-14 | [DOCS] | Initial ARCHITECTURE.md created; pre-populated from FRONTEND_BRIEF.md |
| 2026-05-14 | [FE] | Scaffolded complete Next.js 15 app: layout, page, Header, Hero, TriageApp, InputPane, ResultPane, LoadingSteps, all 5 result blocks, lib/api, lib/samples, lib/types, lib/cn; production build passes clean |
