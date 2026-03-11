# Kyber-Link — Source of Truth

> High-performance tactical dashboard for real-time space and aviation tracking.

---

## Tech Stack

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| Framework | Next.js (App Router) | 16+ | SSR, routing, API routes |
| Language | TypeScript | 5+ | Strict type safety |
| Styling | Tailwind CSS | 4+ | Utility-first, mobile-first |
| UI Components | shadcn/ui | 4+ | Accessible, unstyled primitives |
| Icons | Lucide React | 0.577+ | **Only** icon library — no other icon sets |
| Mapping | Leaflet | 1.9+ | Interactive maps (client-side only) |
| Database/Auth | Supabase | latest | PostgreSQL, real-time subscriptions, Auth |
| State | React built-ins + URL state | — | useState, useReducer, searchParams |

---

## Coding Standards

### Components
- **Functional components only** — no class components, ever.
- One component per file. File name matches the exported component name (PascalCase).
- Use `"use client"` directive only when the component requires browser APIs or interactivity. Default to Server Components.
- Co-locate component-specific types in the same file. Shared types go in `types/`.

### TypeScript
- **Strict mode is ON** (`strict: true` in tsconfig). No `any`. No `ts-ignore` without a comment explaining why.
- Define explicit return types on all functions that are not trivially inferred.
- Use `interface` for object shapes, `type` for unions and computed types.

### Icons
- **Lucide React exclusively.** Do not install or use Heroicons, React Icons, FontAwesome, or any other icon library.
- Import icons directly: `import { Satellite } from "lucide-react"`.

### Styling
- **Mobile-first** — write base styles for mobile, layer up with `md:` and `lg:` prefixes.
- Use Tailwind utility classes. Do not write raw CSS unless absolutely necessary (e.g., complex keyframe animations in `globals.css`).
- Custom design tokens live in `globals.css` as CSS variables under `:root`.
- The Kyber-Tech color palette:
  - Background: `#0a0a0f` (near-black)
  - Surface: `#0f1117` (card backgrounds)
  - Accent (Kyber-blue): `#00d4ff` / `hsl(192, 100%, 50%)`
  - Border: `rgba(0, 212, 255, 0.2)`
  - Text primary: `#e2e8f0`
  - Text muted: `#64748b`
  - Danger: `#ff4444`
  - Success: `#00ff88`

### Data & API
- All external API calls go through Next.js **Route Handlers** in `app/api/`. The browser never calls OpenSky, N2YO, or SpaceX APIs directly. This hides API keys and enables caching.
- Use `fetch` with `next: { revalidate: N }` for ISR (Incremental Static Regeneration) where appropriate.
- Real-time data uses Supabase subscriptions on the client side.

### File & Folder Conventions
```
app/                    # App Router pages and layouts
app/api/                # Route Handlers (server-side API proxies)
components/             # Shared UI components
components/ui/          # shadcn/ui generated components (do not edit manually)
lib/                    # Utility functions, API clients, Supabase client
types/                  # Shared TypeScript types and interfaces
public/                 # Static assets
docs/                   # Architecture, schema, sprint planning
```

---

## Build & Dev Commands

```bash
# Start development server (http://localhost:3000)
npm run dev

# Type-check without emitting
npx tsc --noEmit

# Lint the codebase
npm run lint

# Production build
npm run build

# Start production server (requires build first)
npm run start
```

---

## Environment Variables

Create a `.env.local` file in the root (never commit this):

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# External APIs (server-side only — no NEXT_PUBLIC_ prefix)
N2YO_API_KEY=
OPENSKY_USERNAME=
OPENSKY_PASSWORD=
```

> Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser bundle.
> API keys must NEVER have this prefix.

---

## Key Architectural Decisions

1. **App Router over Pages Router**: Enables React Server Components, streaming, and per-route caching strategies. Chosen for performance at scale.
2. **API Route proxying**: External API keys stay on the server. The client only talks to our own `/api/*` endpoints.
3. **Supabase for real-time**: Its Postgres-backed subscriptions (`supabase.channel()`) allow the map to update live without polling.
4. **Leaflet client-only**: Leaflet requires `window` and DOM APIs. Always wrap in `dynamic(() => import(...), { ssr: false })`.
