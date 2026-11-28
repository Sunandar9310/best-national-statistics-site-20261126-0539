# AngkaNusa — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Sunandar9310/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Sunandar9310/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia: population, economy, health, education and environment, plus the ten largest provinces — every figure with its source and the year it was measured. A static site with no build step and no network requests; charts are hand-drawn SVG from the site's own data file.

## Figures

All national figures come from the World Bank Open Data API (country IDN), read on 28 November 2026. Province populations are Statistics Indonesia (BPS) mid-2025 estimates. Each figure on the site names its source, year and World Bank indicator code, and the Sources page lists them all.

## Run it

```sh
# Serve the site locally (any static server works)
python3 -m http.server 8123 --directory app
# then open http://localhost:8123/
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored `vendor/makefun-frontend.ts`, refusing first if the site is past the gate's caps.

## Layout

- `app/index.html` — page shell: header, navigation, footer
- `app/main.js` — hash router, live indicator search, mobile menu
- `app/views.js` — one renderer per page: overview, five topic pages, provinces, sources
- `app/charts.js` — hand-rolled SVG line, bar, ranked-bar and stacked-bar charts
- `app/data.js` — every figure, series and province, each with source and year
- `app/style.css` — the whole design, system fonts only
- `screenshots/` — renders of the site itself, desktop and phone

---

<sub>Entered on [make.fun](https://make.fun/?ref=nknxnt69&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
