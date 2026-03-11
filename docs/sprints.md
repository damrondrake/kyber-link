# Kyber-Link — Sprint Plan

4 sprints. Each sprint delivers a shippable increment — something you can see and demo.

---

## Sprint 1 — Foundation & Command Center (Current)

**Goal**: A running app with the Kyber-Tech visual identity established. No real data yet, but the skeleton is production-quality.

### Deliverables
- [x] Next.js 15+ initialized, TypeScript strict, Tailwind CSS
- [x] shadcn/ui configured, Lucide React and Leaflet installed
- [x] `CLAUDE.md` source-of-truth document
- [x] `docs/` folder: architecture, schema, sprint plan
- [ ] Kyber-Tech global theme in `globals.css` (CSS variables, fonts, scanning animation)
- [ ] `app/layout.tsx` — root layout with metadata, font loading
- [ ] `app/page.tsx` — Command Center landing page
  - Hero section with animated title
  - 3 status cards: Aviation Feed, Satellite Feed, Next Launch
  - Navigation bar with Kyber-Link logo
- [ ] `components/ui/` — any additional shadcn components needed (Card, Badge, Separator)
- [ ] `app/api/` structure scaffolded (empty route handlers as placeholders)
- [ ] `.env.local.example` file documenting required environment variables

### Definition of Done
The landing page renders at `localhost:3000` with the Kyber-Tech aesthetic. All TypeScript compiles with zero errors.

---

## Sprint 2 — Data Integration & Live API Layer

**Goal**: Real data flowing from all three external APIs through our proxy layer into UI components.

### Deliverables
- [ ] **Supabase setup**: Project created, env vars configured, client initialized at `lib/supabase/client.ts` and `lib/supabase/server.ts`
- [ ] **OpenSky Route Handler** `app/api/aviation/route.ts`
  - Fetches live aircraft states for a configurable bounding box
  - Returns normalized `Aircraft[]` type
  - Caches with `revalidate: 10`
- [ ] **N2YO Route Handler** `app/api/satellites/route.ts`
  - Fetches satellites above a given lat/lng/radius
  - Returns normalized `Satellite[]` type
  - Caches with `revalidate: 30`
- [ ] **SpaceX Route Handler** `app/api/launches/route.ts`
  - Fetches next upcoming launch and last 5 launches
  - Returns normalized `Launch[]` type
  - Caches with `revalidate: 3600`
- [ ] **Type definitions** in `types/api.ts`: `Aircraft`, `Satellite`, `Launch`
- [ ] **`<DataStream />`** component: animated live data ticker showing aircraft count, satellite count, next launch
- [ ] **`<TrackingPanel />`**: tabbed panel (Aircraft / Satellites / Launches) with live-refreshing data table
- [ ] Loading states with skeleton loaders (shadcn Skeleton)
- [ ] Error boundaries for failed API fetches

### Definition of Done
All three API tabs show real data. Refreshing the aircraft tab every 10s updates the count.

---

## Sprint 3 — Interactive Map UI

**Goal**: A Leaflet map is the centerpiece. Aircraft and satellites are plotted as live markers.

### Deliverables
- [ ] **`<CommandMap />`** — dynamic import (`ssr: false`), full-screen Leaflet map
  - Custom tile layer (dark map theme — CartoDB Dark Matter)
  - Aircraft markers: airplane icon, tooltip with callsign + altitude + speed
  - Satellite markers: satellite icon, tooltip with name + elevation + azimuth
  - Marker clustering for dense areas (leaflet.markercluster)
- [ ] **Map controls panel**: filter by asset type, toggle layers, zoom to bounding box
- [ ] **Asset detail drawer**: click any marker → slide-out panel with full asset details
  - Aircraft: full state vector, track history polyline on map
  - Satellite: orbital parameters, next pass countdown, sky chart
  - Launch: mission details, webcast link, countdown timer
- [ ] **Bounding box selector**: draw a rectangle on the map to scope aviation data fetch
- [ ] **`<LaunchCountdown />`** widget: overlay on map showing time to next SpaceX launch
- [ ] Mobile-responsive: map takes full viewport on mobile, panels slide up from bottom

### Definition of Done
The map shows live aircraft and satellites. Clicking a marker opens the detail drawer with accurate data.

---

## Sprint 4 — User Auth, Watchlists & Alerts

**Goal**: Users can sign up, save assets to watchlists, and receive alerts.

### Deliverables
- [ ] **Supabase Auth integration**
  - Email/password sign up and sign in
  - OAuth: Google provider
  - Middleware (`middleware.ts`) protecting authenticated routes
  - Session management with `@supabase/ssr`
- [ ] **Auth UI**: Sign In / Sign Up pages at `app/(auth)/signin` and `app/(auth)/signup`
- [ ] **User profile page** `app/profile/page.tsx`
- [ ] **Watchlist CRUD**
  - Create, rename, delete watchlists
  - Add / remove assets from watchlists directly from the map detail drawer
- [ ] **`<WatchlistPanel />`**: sidebar showing all watchlisted assets with their current live status
- [ ] **Supabase real-time subscriptions**: watchlist changes propagate instantly across tabs
- [ ] **Alert system (basic)**
  - In-app toast notifications (shadcn Toast/Sonner)
  - Alert when a watched aircraft drops below configured altitude
  - Alert when a watched launch is T-1 hour
- [ ] **Supabase database migration files** in `supabase/migrations/`

### Definition of Done
A user can sign up, add the ISS to a watchlist, and receive an in-app notification when it rises above the horizon. All data is persisted in Supabase.
