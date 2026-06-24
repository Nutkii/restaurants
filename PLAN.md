# Restaurant Discovery App — Build Plan

**Stack:** Next.js (App Router) + TypeScript + Tailwind v4 · Mock data + fake auth · Leaflet + OpenStreetMap

**Palette:** Burgundy `#4A0E17` (primary dark) · Cream `#FDFBF7` (surface) · muted rose/gold accents

---

## Phase 1 — Setup & Architecture
- `create-next-app` (TS, Tailwind, App Router, ESLint, src dir).
- Tailwind theme tokens in `globals.css` (`@theme`): burgundy/cream/rose/gold, fonts (serif display + sans body).
- Folder layout:
  - `src/app` — routes
  - `src/components` — UI (Navbar, Footer, Card, FilterPanel, Map, ReviewForm…)
  - `src/lib` — mock data, types, filter logic
  - `src/hooks` — `useAuth`, `useFilters`, `useVisited`
  - `src/context` — `AuthProvider`
- Root layout: responsive Navbar + Footer.

**Deliverable:** runs `npm run dev`, themed shell, nav/footer.

## Phase 2 — Schema & Auth
- `src/lib/types.ts`: `User` (role: `customer | owner`), `Restaurant`, `Review`, enums for filters (Vibe, Parking, Noise, Lighting, Seating). Prisma-ready shapes.
- `src/lib/data.ts`: ~12 seeded Tbilisi restaurants w/ real-ish coords.
- Fake auth: `AuthContext` + `localStorage`. Register/login pages for both roles, validated forms (react-hook-form + zod).
- Role gating: customer → dashboard, owner → portal.

**Deliverable:** register/login, role persists, protected routes.

## Phase 3 — Dashboard & Filters
- Hero: warm headline, appetizing bg, big search bar.
- Filter panel (sidebar): cuisine, price + niche filters:
  - **Vibe** (Romantic/Lively/Cozy/Aesthetic)
  - **Parking** (Lot/Street/Valet/Difficult)
  - **Outdoor** (Heated patio/Rooftop/Garden)
  - Noise + Lighting.
- Pure filter fn in `src/lib/filter.ts`. Results = responsive card grid.

**Deliverable:** live filtering, scannable grid.

## Phase 4 — Map
- `react-leaflet` + OSM tiles (zero key). Split view grid | map, toggle on mobile.
- Pins update with active filters. Click pin → cream popup mini-profile + "View details".
- *(Optional later: MapTiler free vector tiles for prettier look — needs free key.)*

**Deliverable:** synced map + filters + popups.

## Phase 5 — Profiles, Reviews, History
- Dynamic route `app/restaurant/[id]`: details, hours, vibe tags, mini-map.
- Review section: star rating + predefined vibe tags + text. Customers only.
- "I've Visited" button → saves to Visited History on customer profile (`localStorage` for now).

**Deliverable:** full profile, reviews, visited list.

## Phase 6 — Owner Portal
- Owner dashboard: manage existing listing or submit new.
- Submission form: all niche filters + address + coords + photos + menu link.
- Dark burgundy "executive" theme variant.

**Deliverable:** owners create/edit listings (in-memory).

---

## Notes / limits
- Mock data = no persistence across reload beyond `localStorage` (auth + visited). Add `localStorage` persistence for listings/reviews as a cheap win.
- Swap path to real backend: types already Prisma-shaped → add Supabase/Prisma + API routes, replace `lib/data.ts` calls. Phase 1-6 UI unchanged.
