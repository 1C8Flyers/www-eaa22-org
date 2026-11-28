# EAA Chapter 22 Hugo Website

Modern Hugo site for EAA Chapter 22 with automatic Google Calendar event ingestion and photo feed integration.

## Features

- Hugo-powered static site (no CMS)
- Calendar pipeline: public ICS feed first, Google Calendar API fallback
- Recurring event expansion and rolling window (`EVENTS_DAYS_AHEAD`, default 180)
- Category parsing from title prefixes (`YE:`, `Meeting:`, `Fly-In:`)
- Event detail pages generated at build time
- Per-event `.ics` files generated at build time
- Home photo strip populated from Google Drive feed via Apps Script
- Fixed chapter brand palette in `site/assets/css/brand.css`
- Docker multi-stage production image + dev workflow

## Environment Variables

- `GOOGLE_CALENDAR_API_KEY` (optional, only used if ICS fetch fails)
- `EVENTS_DAYS_AHEAD` (optional, default: `180`)
- `PHOTO_FEED_URL` (optional, default: chapter Apps Script photo feed)
- `PHOTO_STRIP_LIMIT` (optional, default: `12`)
- `HUGO_BASEURL` (optional, deployment canonical URL, default: `https://www.eaa22.org/`)
- `HUGO_GOOGLE_ANALYTICS_ID` (optional, GA4 Measurement ID like `G-XXXXXXXXXX`)

## Analytics (GA4)

- Primary setting: `site/hugo.toml` → `[services.googleAnalytics]` → `ID`
- Current configured ID: `G-GF9NRRXFN8`
- Optional override: set env var `HUGO_GOOGLE_ANALYTICS_ID` during build/deploy
- Tracking snippet is injected globally via `site/layouts/_default/baseof.html`

## GitHub Pages + Custom Domain

- GitHub Pages custom domain should be set to `www.eaa22.org`
- Workflow default base URL is `https://www.eaa22.org/`
- Optional repo variable override:
  - `HUGO_BASEURL` (if you ever need to temporarily deploy to a different domain)

### DNS Checklist (Cloudflare)

- `A` `eaa22.org` → `185.199.108.153` (`DNS only`)
- `A` `eaa22.org` → `185.199.109.153` (`DNS only`)
- `A` `eaa22.org` → `185.199.110.153` (`DNS only`)
- `A` `eaa22.org` → `185.199.111.153` (`DNS only`)
- `CNAME` `www` → `1c8flyers.github.io` (`DNS only`)
- In GitHub Pages, set custom domain to `www.eaa22.org` and enable **Enforce HTTPS** after cert issuance
- (Recommended) add a 301 redirect from `eaa22.org/*` to `https://www.eaa22.org/$1`

## Local Dev (Docker)

- Start live Hugo dev server:
  - `docker compose up dev`
- Site URL:
  - http://localhost:1313

This runs:
1. Event fetch/generation
2. Photo feed fetch/generation
3. `hugo server` with live reload

## Production

- Build and serve:
  - `docker compose up -d web`
- Site URL:
  - http://localhost:8080

## Build Pipeline

At build/start time:

1. `scripts/fetch-events.mjs`
   - Tries Google public ICS feed first
   - Falls back to Google Calendar API if needed and key is available
   - Normalizes and stores events in:
     - `site/data/events.json`
     - `site/data/events.cache.json` (last successful fetch)
   - Generates:
     - `site/content/events/<slug>.md`
     - `site/static/ics/<slug>.ics`

2. `scripts/fetch-photos.mjs`
   - Calls photo API list endpoint at `PHOTO_FEED_URL?action=list`
   - For each item, fetches `imageApi` JSON payload with base64 image data
   - Writes generated static images to:
     - `site/static/images/photo-feed/`
   - Stores normalized strip metadata in:
     - `site/data/photos.json`
     - `site/data/photos.cache.json` (last successful fetch)

3. (Optional manual) `scripts/extract-brand-colors.mjs`
   - Rebuilds `site/assets/css/brand.css` if you intentionally want to refresh the palette

### Published URLs

`npm run build:hugo` checks `scripts/published-routes.json`, a snapshot of the
live sitemap taken for the redesign. Keep existing page paths or provide an
explicit redirect at the old path. For snapshot event URLs that are no longer
in the calendar feed, the build writes a redirect page to the upcoming schedule
without overwriting any current event. Review the live sitemap again before
launch to account for events published since the snapshot.

## Structure

- `site/` Hugo site
- `scripts/` Node build scripts
- `Dockerfile` multi-stage build
- `docker-compose.yml` dev + prod services
