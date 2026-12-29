# Motorcycle Store & Battery Showcase Website

A fast, responsive showcase website built for a two-wheeler motorcycle dealership that also stocks **bike & CPU/UPS backup batteries** and provides **repairs exclusively for the companies they sell**.

## Tech Stack

- **Vite 6** — blazing-fast dev server and static production build (`dist/`)
- **Semantic HTML5** — native `<dialog closedby="any">` modals, exclusive `<details name="faq">` accordion, accessible ARIA tablists
- **Modern Vanilla CSS** — strict 4-color design token system (`tokens.css`), `color-mix(in oklab, ...)`, CSS scroll-driven shrinking header & entry reveals with reduced-motion and forced-colors support
- **Vanilla ES Modules** — single source of truth in `src/data/store.js` with zero framework bloat

## 4-Color Palette

| Role | Color | Hex |
| :--- | :--- | :--- |
| Primary Dark / Ink | Obsidian Asphalt | `#111315` |
| Primary Light / Surface | Showroom Alabaster | `#F5F3EE` |
| Motorsport Action Accent | Ignition Vermilion | `#D6361F` |
| Battery / Hardware Accent | Volt Brass | `#C88A1E` |

## Customizing With Client Store Details

Edit **one file**: [`src/data/store.js`](src/data/store.js)

- `STORE_CONFIG` — Store name, address lines, phone number, WhatsApp number (`91XXXXXXXXXX`), opening hours, and Google Maps link (`https://maps.app.goo.gl/RphZqhu4wsR15dL86`).
- `PARTNER_BRANDS` — Exact two-wheeler companies sold by the client. The **Repair Eligibility Checker** and **Enquiry Form** automatically sync with this list.
- `BIKES` — Featured showroom models, indicative pricing, specs, and photo paths.
- `BATTERY_GROUPS` — Bike/scooter, CPU & UPS, and inverter battery tiers.
- `SERVICE_PACKAGES` / `WORKFLOW_STEPS` / `FAQS` — Workshop offerings and policies.

Replace images inside `public/images/` whenever you have real store photographs (keep filenames or update paths in `src/data/store.js`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Deploys out of the box to **GitHub Pages**, **Cloudflare Pages**, **Vercel**, or **Netlify** from `dist/`.
