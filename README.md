# BLong · Digital Experience (prototype)

Clickable prototype of the VEaaS platform, built on the VentureWeavers app look (the complex, a slide per pillar, pop-up panels) with the VEaaS images.

Open `index.html` (or host the folder on any static host, e.g. Vercel). No build step. Sample content only; no data is saved and no money moves.

## Structure
- `index.html` – shell
- `assets/shell.js` – complex, slides, navigation, panels, shared interactions
- `assets/ai.js` – Ask BLong assistant (scripted answers and confirmable actions)
- `assets/kit.js` – colours, sample data, HTML helpers
- `assets/p-*.js` – screens per pillar: edu, intel, media, support, capital, space (space & community), me (My space, updates, notifications, messages, checkout)
- `assets/blong.css` – additions on top of `app.css` / `common.css`
- `assets/buildings/` – the seven cutouts; `home-wide.webp`, `home-tall.webp` – the complex

## Routes
Every screen has a link: `#p=<route>`, e.g. `#p=edu/market`, `#p=edu/lesson/fund-5`, `#p=support/experts`, `#p=space/rooms`, `#p=me/overview`. Slides: `#s=edu`, `#s=me`.

## White label
The name appears in `index.html` (title, logo), `kit.js` (`NAMES.home`) and `ai.js` (assistant name). Change those to rebrand.
