# Bridge website design lab

Isolated copy of `dmanuge/bridge-website` for local experimentation.

## Edit these

- `src/pages/lab/version-4.astro`
- `src/pages/lab/version-7.astro`
- `src/pages/lab/_version-2-base.astro` (shared hero base used by the V7 lab)

## Preview

```bash
cd ~/bridge-website-lab
npm install
npm run images   # first time only, if optimized assets are missing
npm run dev -- --host 127.0.0.1 --port 4322
```

Open http://127.0.0.1:4322/lab

This folder is not linked to the GitHub fork. Do not push from here unless you intentionally add a remote.


## Hero image variations

Browse and preview: http://127.0.0.1:4322/lab/heroes

- Split heroes live in `assets/images/lab-heroes/`
- Door crops live in `assets/images/lab-doors/`
- Default selection is `defaultLabHeroId` in `src/data/labHeroes.ts`
- Preview any split on a page with `?hero=a` through `?hero=e`


### Walmart-blue + dither motion

- Stills: `?hero=a-blue` / `?hero=d-blue`
- Animated dither: `?hero=a-dither` / `?hero=d-dither`
- Motion is staggered (suitcases → shoppers → truck) and respects `prefers-reduced-motion`
- Component: `src/components/LabDitherHero.astro`


## Hotel financing options

Browse with the experiments-style carousel:

```bash
open http://127.0.0.1:4322/lab/hotel
```

- Arrow keys / side arrows / dots to switch options
- Direct pages: `/lab/hotel/v1` … `/lab/hotel/v4`
- Shared close sections: `src/components/hotel-lab/HotelLabClose.astro`


## Hotel wins breadth (6 options)

```bash
open http://127.0.0.1:4322/lab/hotel/breadth
```

Category dollar ranges from production hotel financing page, plus six treatments for “Over $500M closed in 2025.”

## Homepage prototypes (root)

- `/version-11` — daytime dithered split hero
- `/version-13` — Square-inspired dual-panel placeholder film (hotels | consumer brands)
- `/version-14` — Square-style scroll zoom: V13 → brighter locked V6 two-doors (extra scroll hold)

