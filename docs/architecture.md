# Kyber-Link — System Architecture

## Overview

Kyber-Link follows a **layered proxy architecture**. The browser never touches external APIs directly. All data flows through our Next.js server, which acts as a secure, cacheable middleware layer. This pattern is the industry standard for any app that consumes paid or rate-limited third-party APIs.

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                          │
│                                                                   │
│   React Components ──► Supabase Client ──► Real-time Updates     │
│          │                                                        │
│          └──► fetch("/api/aviation")                             │
│          └──► fetch("/api/satellites")                           │
│          └──► fetch("/api/launches")                             │
└──────────────────────────────┬──────────────────────────────────┘
                               │ HTTPS
┌──────────────────────────────▼──────────────────────────────────┐
│                    NEXT.JS SERVER (Route Handlers)               │
│                                                                   │
│   /api/aviation    → proxy + cache → OpenSky Network REST API    │
│   /api/satellites  → proxy + cache → N2YO REST API               │
│   /api/launches    → proxy + cache → SpaceX API (public GraphQL) │
│                                                                   │
│   Caching Strategy: next: { revalidate: 10 } for live data      │
│                     next: { revalidate: 3600 } for launch data   │
└──────────────────────────────┬──────────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────────┐
│                         SUPABASE                                  │
│                                                                   │
│   PostgreSQL ─── users, watchlists, tracked_assets tables        │
│   Auth ────────── JWT-based, email/OAuth providers               │
│   Real-time ───── Postgres CDC → WebSocket → Client              │
│   Edge Functions ─ (future) Alert triggers, push notifications   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Sources

### 1. OpenSky Network (Aviation)
- **URL**: `https://opensky-network.org/api/`
- **Auth**: Optional username/password for higher rate limits (anon = 10 req/10s)
- **Key Endpoint**: `GET /states/all?lamin=&lomin=&lamax=&lomax=` — returns all live aircraft within a bounding box
- **Data**: ICAO24 transponder code, callsign, origin country, longitude, latitude, altitude, velocity, heading, on_ground flag
- **Update Rate**: Every 10 seconds (OpenSky refreshes every 10s)
- **Our Cache TTL**: `revalidate: 10`

### 2. N2YO (Satellites)
- **URL**: `https://api.n2yo.com/rest/v1/satellite/`
- **Auth**: API key required (query param `?apiKey=`)
- **Key Endpoints**:
  - `GET /positions/{id}/{observer_lat}/{observer_lng}/{observer_alt}/{seconds}` — TLE-calculated positions
  - `GET /above/{lat}/{lng}/{alt}/{search_radius}/{category_id}` — satellites above a location
  - `GET /radiopasses/{id}/{lat}/{lng}/{alt}/{days}/{min_elevation}` — upcoming passes
- **Data**: Satellite name, NORAD ID, azimuth, elevation, latitude, longitude, altitude
- **Update Rate**: Every 30 seconds (orbital mechanics don't change fast)
- **Our Cache TTL**: `revalidate: 30`

### 3. SpaceX API (Launches)
- **URL**: `https://api.spacexdata.com/v5/`
- **Auth**: None (public API)
- **Key Endpoints**:
  - `POST /launches/query` — filter by upcoming, past, etc.
  - `GET /launches/next` — next upcoming launch
  - `GET /launches/latest` — most recent launch
- **Data**: Mission name, launch date, rocket, launchpad, success status, links (webcast, article)
- **Update Rate**: Changes rarely (only when new launches are announced)
- **Our Cache TTL**: `revalidate: 3600` (1 hour)

---

## Component Data Flow

```
Page (Server Component)
│
├── fetches initial data server-side (zero loading flash)
│
└── passes data as props to:
    │
    ├── <CommandMap />  (client, Leaflet, "use client")
    │   ├── reads aviation data → plots aircraft markers
    │   ├── reads satellite data → plots satellite markers
    │   └── subscribes to Supabase real-time for watchlist updates
    │
    ├── <TrackingPanel /> (client, "use client")
    │   ├── polls /api/aviation every 10s via setInterval
    │   └── displays live data table
    │
    └── <LaunchCountdown /> (server component, revalidates every hour)
        └── renders static countdown from SpaceX API data
```

---

## Caching Philosophy

| Data Type | Freshness Need | Strategy |
|---|---|---|
| Aircraft positions | Seconds | `revalidate: 10` in Route Handler |
| Satellite positions | 30 seconds | `revalidate: 30` in Route Handler |
| Launch schedules | Hours | `revalidate: 3600` in Route Handler |
| User watchlists | Real-time | Supabase real-time subscription |

Next.js ISR (Incremental Static Regeneration) via `revalidate` means: the first request after a cache expiry triggers a background re-fetch. All other requests get the cached response instantly. This gives us near-real-time data without hammering external APIs.

---

## Security Boundaries

- `NEXT_PUBLIC_*` env vars → safe for client bundle (Supabase URL, anon key)
- All other env vars → server-only (API keys, service role key)
- The Next.js Route Handler (`/api/*`) is the **only** place that reads server-only secrets
- Supabase Row-Level Security (RLS) policies enforce that users can only read/write their own watchlists
