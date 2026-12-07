# Atlassian Best Practices

Static mind-map site (no backend) of best practices for 11 Atlassian solutions: Jira, Jira Service Management, Confluence, Rovo, Assets (a moon of JSM), Guard, Statuspage, Jira Product Discovery, Loom, Trello and Jira Align. Only Jira, JSM and Confluence carry a Marketplace Apps satellite.

**Flow:** solution → one of five phases (Initiation, Planning, Execution, Monitoring & Controlling, Closure) → best practice.
Each node shows why it matters, the practice itself, related practices and sources.
Practices used by several solutions exist **once** (dashed nodes with several product logos) and are linked into every solution that uses them.

Keys: `←` / `→` previous / next (depth-first through phases and practices), `Esc` up one level. Every view has a deep link, e.g. `#/jsm/s-automation`.

## Content
- `*-best-practice.md` — source practices (each `## N. Title` becomes a node). Jira/JSM/Confluence files end with a generated research addendum (between `<!-- research:begin/end -->`, ignored by the build); `assets-`, `rovo-`, `guard-`, `statuspage-`, `jpd-`, `loom-`, `trello-` and `align-best-practice.md` are generated in full, as is `integrations.md` (the integration map). Regenerate with `node scripts/sync-md.mjs`.
- `content/apps.config.json` / `content/apps.json` — the Marketplace apps docked at each solution's "Apps" space station. `node scripts/fetch-apps.mjs` refreshes listing data (description, vendor, docs, installs) and logos (`img/apps/`) from the public Atlassian Marketplace API; the build embeds the result.
- `content/refs/<solution>.json` — "why it matters", related links, extra text, new practices and references.
- `content/refs/phases.json` — phase summaries and general framework references (PMI, ITIL, ISO, ...).
- Languages (English, 繁體中文（台灣）, 日本語): the switcher in the top bar reloads the page with `js/lang-zh.js` / `js/lang-ja.js` (generated; `?lang=zh|ja|en` also works). Texts live in `content/i18n/`: `src/chunk-NN.json` (extracted English, `node scripts/i18n-extract.mjs 9`), `zh/` and `ja/` (translations, machine quality, native review recommended), `ui-zh.json` / `ui-ja.json` (interface strings keyed by English text). After editing English content run extract, translate changed entries, `node scripts/i18n-check.mjs all zh` (and `ja`), then `node scripts/i18n-build.mjs`. Reference titles, product names and URLs stay English.
- `scripts/build-data.mjs` — phase assignment, the `SHARED` merge table and cross-links; writes `js/data.js`.

    node scripts/build-data.mjs

## Logos
`img/*.svg` are the Atlassian product icons from the Apache-2.0 `@atlaskit/logo` package
(`scripts/extract-logos.mjs`). Atlassian, Jira and Confluence are trademarks of Atlassian.

## Deploy
Push to `main`; `.github/workflows/pages.yml` rebuilds the data and publishes to GitHub Pages
(Settings → Pages → Source: GitHub Actions).
