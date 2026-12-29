# Momin E-bike and Batteries

Showcase website and photo gallery for **Momin E-bike and Batteries** (Nighoj, Parner, Ahmednagar, Maharashtra) — featuring two-wheelers & e-bikes, **bike & CPU/UPS backup batteries**, **brand-exclusive repairs**, and a dedicated **Gallery** page with store photos from Google Maps.

## Live Links

- **Live Website (GitHub Pages):** https://pranav-6944.github.io/momin-ebike-and-batteries/
- **Repository:** https://github.com/pranav-6944/momin-ebike-and-batteries

## Tech Stack

- **Vite 6** (multi-page build for `index.html` + `gallery.html`)
- **Semantic HTML5** — native `<dialog closedby="any">` modals & fullscreen lightbox, exclusive `<details name="faq">` accordion, accessible ARIA tablists
- **Modern Vanilla CSS** — strict 4-color token system (`#111315`, `#F5F3EE`, `#D6361F`, `#C88A1E`), `color-mix(in oklab, ...)`, scroll-driven header & reveal animations
- **Vanilla ES Modules** — single source of truth in `src/data/store.js` and `src/data/gallery.js`

## Gallery Photos

All 10 publicly accessible photos from the [Google Maps listing](https://maps.app.goo.gl/RphZqhu4wsR15dL86) are bundled locally under `public/images/gallery/map-01.jpg` through `map-10.jpg` (so signed Google URLs never expire). The remaining 8 of 18 Google Maps photos were gated behind Google sign-in — you can add them anytime by placing `map-11.jpg` .. `map-18.jpg` in `public/images/gallery/` and bumping the array length in `src/data/gallery.js`.

## Customizing Store Details

Edit [`src/data/store.js`](src/data/store.js) to update:
- `phoneDisplay` / `phoneHref` / `whatsappNumber` (currently set to `+91 98609 29294`)
- Exact `PARTNER_BRANDS`, `BIKES`, indicative pricing, and opening days/hours

## Development & Build

```bash
npm install
npm run dev
npm run build
```
