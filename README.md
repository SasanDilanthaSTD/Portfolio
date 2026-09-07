# Sasan Dilantha Portfolio

A production-grade Next.js portfolio with an interactive Spline guide named Odin and two connected visitor journeys.

- `/` — Odin welcome and route selection
- `/portfolio` — familiar section-based portfolio
- `/story` — interactive command-deck narrative

TechStory supports `help`, `travel about`, `travel experience`, `travel projects`, `travel skills`, `travel contact`, `travel cv`, `download cv`, `clear`, `general`, and `home`. `cd`, `open`, and `go` work as travel aliases.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js.

## Quality checks

```bash
npm run check
npm run build
```

The visual QA evidence and report are stored under `qa/` and `design-qa.md`.

## Stack

- Next.js App Router, React, TypeScript, and Tailwind CSS
- Motion for varied route and destination transitions with reduced-motion support
- Spline React runtime with a self-hosted scene and WASM asset
- Lucide and React Icons

Portfolio content is centralized in `src/data/portfolio.ts`. The public graduate résumé is stored at `public/Sasan_Dilantha_CV.pdf`.

See `THIRD_PARTY_NOTICES.md` for the reference component and asset sources.
