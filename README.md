# Hantavirus Signal Desk

> **Archived project.** Retired 30 November 2026. The dashboard stays online as a record, with its data frozen at the final sync. It no longer updates and is not a source of current health information.

**Live (frozen) dashboard:** https://beastros.github.io/hantavirus-dashboard/

A personal outbreak-tracking dashboard built in May 2026 to follow the Andes-strain hantavirus cluster linked to the expedition ship **MV Hondius**. It pulled together official reports, news and public discussion into one "signal desk" view, refreshed automatically every 15 minutes while the story was active.

## What it showed

- **Outbreak map** (Mapbox): case locations, likely origins, affected countries and the ship's track.
- **Case registry**: one row per reported case with nationality, location, outcome and source, plus outcome charts.
- **Headline ticker and news feed** from WHO, CDC, BBC, STAT, NEJM, The Lancet, the Guardian, the New York Times and Science News, filtered by keyword.
- **Reddit intel**: hot and new posts from r/hantavirus.
- **Ship panel and strain readout**: the MV Hondius route and status, and key facts about the Andes virus.
- **Canary panel**: simple early-warning signals: stale feeds, rising counts, spikes in search interest.

## How it worked

```
RSS feeds + Reddit + ship AIS ──► ingest/run.py (Python, every 15 min on GitHub Actions)
                                    │  keyword filter, Claude extracts case details from articles
                                    ▼
                              public/data/*.json  ──► React + Vite dashboard ──► GitHub Pages
```

- **Frontend:** React 18, TypeScript, Vite, Mapbox GL (`src/`).
- **Ingest:** Python 3.12 with feedparser and httpx; the Anthropic API turned news articles into structured case rows (`ingest/`).
- **Hosting:** GitHub Pages, rebuilt after each ingest.

Architecture and data contracts: [PROJECT.md](PROJECT.md). Conventions and lessons learned (Mapbox on iPhone, RSS date handling): [CODE_RULES.md](CODE_RULES.md).

## Retirement notes

- The scheduled ingest workflow was removed, so nothing runs or calls paid APIs any more. The ingest code is kept in `ingest/` for reference.
- The dashboard's clock is pinned to the final sync (`src/archive.ts`), so "time ago" labels and staleness checks read exactly as they did on the last live day.
- The Reddit column shows the last snapshot that had posts (17 November 2026); Reddit stopped returning listings to the ingest after that.
- The map relies on the `VITE_MAPBOX_TOKEN` repository secret, which is built into the published site. Keep that token valid, or the map goes blank.

## Run it locally

Requires Node.js 18+ and, for the map, a Mapbox token.

```bash
npm install
cp .env.example .env.local   # set VITE_MAPBOX_TOKEN=pk.…
npm run dev
```

Without a token, everything except the map still loads.

## Honest use

Reporting on rare diseases is uneven. The figures are what this project linked and counted under its own rules at the time, not a complete or official surveillance record.
