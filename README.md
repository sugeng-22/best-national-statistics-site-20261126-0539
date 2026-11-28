[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/sugeng-22/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/sugeng-22/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Indonesia in Numbers — the national statistics of Indonesia

Built for make.fun's **best-national-statistics-site-20261126-0539** bounty. A static
national statistics site for the Republic of Indonesia: population, economy, work and
wellbeing, and the regions — every figure a real, published statistic that names its
publisher and year beside it.

The site republishes official statistics only. Its sources are BPS — Statistics
Indonesia (censuses, national accounts, the Sakernas labour survey and the Susenas
household survey), the World Bank's World Development Indicators, the UN Population
Division's World Population Prospects 2024 and the UNDP Human Development Report.

## What a visitor gets

- **Overview** — the headline numbers (284.4 million people, US$1.40 trillion of GDP,
  US$4,925 per person, 5.03% growth), population at every census since 1971, and the
  six largest industries.
- **People** — the census chart, an age-structure donut (68.3% of working age), eight
  society indicators with sources, and the most populous provinces.
- **Economy** — a working toggle between ten years of GDP in US dollars and the real
  growth rate through the pandemic, plus all seventeen BPS industries ranked.
- **Work & wellbeing** — the poverty trend 2019–2025 (10.14% down to 8.47%), jobs,
  informality, wages and inequality indicators.
- **Regions** — the ten most populous provinces in a searchable table, and why Java
  holds about 56% of the nation.
- **Sources** — who publishes each figure, and how to read them (census vs projection,
  national vs international poverty lines).

## Run it

The site is plain files under `app/` — open `app/index.html` in a browser, or serve
the folder with any static server. There is no build step and the site makes no
network requests: its content, charts and styles are all its own files.

The hand-in program (`main.ts`, Node 22, standard library only) copies `app/` and
`screenshots/` to the output directory and writes `dossier.json` with the vendored
make.fun library:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Two runs write the same bytes: everything derives from the files in this repository.

## Layout

- `main.ts` — the hand-in program: site and screenshots in, dossier out.
- `app/index.html` — the page shell: header, navigation, footer.
- `app/data.js` — every figure the site shows, each with its source and year.
- `app/charts.js` — the hand-rolled SVG charts (bars, ranked bars, line, donut).
- `app/views.js` — one renderer per page, plus the GDP toggle and province filter.
- `app/main.js` — the hash router that ties pages and controls together.
- `app/style.css` — the whole design, phone and desktop.
- `vendor/makefun-frontend.ts` — the kit's dossier library, vendored unchanged.
- `screenshots/` — the overview, the people page, the economy page, and the overview
  at a phone's size.

MIT licensed (see `LICENSE`). The statistics themselves belong to their publishers.

---

<sub>Entered on [make.fun](https://make.fun/?ref=707za467&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
