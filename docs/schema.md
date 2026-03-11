# Kyber-Link — Supabase Database Schema

## Design Principles

- **UUID primary keys** everywhere — globally unique, no sequential guessing.
- `created_at` / `updated_at` on every table — auditing and ordering.
- **Row-Level Security (RLS) enabled on all tables** — users can only touch their own data.
- Foreign keys to `auth.users` (Supabase's managed auth table) — not a custom users table. We extend it with a `profiles` table.

---

## Tables

### `profiles`
Extends Supabase's `auth.users` with application-specific user data.
Created automatically via a Postgres trigger on new user signup.

```sql
CREATE TABLE public.profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username    TEXT UNIQUE,
  display_name TEXT,
  avatar_url  TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Trigger: auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);
```

---

### `watchlists`
A user can have multiple named watchlists (e.g., "ISS Pass Tonight", "Cargo Flights").

```sql
CREATE TABLE public.watchlists (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  description TEXT,
  is_default  BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_watchlists_user_id ON public.watchlists(user_id);

-- RLS
ALTER TABLE public.watchlists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own watchlists"
  ON public.watchlists FOR ALL
  USING (auth.uid() = user_id);
```

---

### `tracked_assets`
The individual items inside a watchlist. An asset can be an aircraft, satellite, or launch.

```sql
CREATE TYPE public.asset_type AS ENUM ('aircraft', 'satellite', 'launch');

CREATE TABLE public.tracked_assets (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  watchlist_id    UUID NOT NULL REFERENCES public.watchlists(id) ON DELETE CASCADE,
  user_id         UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,

  -- The type of asset being tracked
  asset_type      public.asset_type NOT NULL,

  -- External identifier: ICAO24 for aircraft, NORAD ID for satellites, SpaceX ID for launches
  external_id     TEXT NOT NULL,

  -- Human-readable label (e.g., callsign, satellite name, mission name)
  label           TEXT NOT NULL,

  -- Optional user note
  note            TEXT,

  -- Alert threshold: notify if altitude drops below this (meters), for aircraft/satellites
  alert_altitude_m  INTEGER,

  -- Alert: notify on launch events
  alert_on_launch   BOOLEAN DEFAULT FALSE,

  created_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at      TIMESTAMPTZ DEFAULT NOW() NOT NULL,

  -- Prevent duplicate tracking of the same asset in the same watchlist
  UNIQUE (watchlist_id, external_id, asset_type)
);

CREATE INDEX idx_tracked_assets_watchlist ON public.tracked_assets(watchlist_id);
CREATE INDEX idx_tracked_assets_user ON public.tracked_assets(user_id);
CREATE INDEX idx_tracked_assets_type ON public.tracked_assets(asset_type);

-- RLS
ALTER TABLE public.tracked_assets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own tracked assets"
  ON public.tracked_assets FOR ALL
  USING (auth.uid() = user_id);
```

---

## Entity Relationship Diagram

```
auth.users (Supabase managed)
    │ 1
    │ ─────── triggers ──────► profiles (1:1)
    │
    │ 1
    ▼
profiles
    │ 1
    ▼
watchlists (1:many)
    │ 1
    ▼
tracked_assets (1:many)
    │
    ├── asset_type: 'aircraft'  → external_id = ICAO24 code
    ├── asset_type: 'satellite' → external_id = NORAD catalog number
    └── asset_type: 'launch'    → external_id = SpaceX launch ID
```

---

## Supabase Real-time Configuration

Enable real-time on the tables that need live UI updates:

```sql
-- In Supabase dashboard: Database > Replication > Tables
-- Enable for:
ALTER PUBLICATION supabase_realtime ADD TABLE public.tracked_assets;
ALTER PUBLICATION supabase_realtime ADD TABLE public.watchlists;
```

The client subscribes like this:
```typescript
supabase
  .channel('watchlist-changes')
  .on('postgres_changes', {
    event: '*',
    schema: 'public',
    table: 'tracked_assets',
    filter: `user_id=eq.${userId}`,
  }, handleChange)
  .subscribe();
```
