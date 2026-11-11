# bigballs.ooo

Mysterious, video-driven static site built with **Astro 7** + **Tailwind CSS 4**, deployed as pure **Cloudflare Workers Static Assets** (no adapter, assets-only).

Hero is a muted, looping Cloudflare Stream embed with atmospheric overlays.

## Stack

- Astro 7 (static output)
- Tailwind CSS 4 via `@tailwindcss/vite`
- `@astrojs/sitemap`
- Content Collections (ready)
- Cloudflare Stream for the primary visual
- Full Open Graph + Twitter cards + JSON-LD structured data
- `robots.txt` + auto-generated sitemap
- Google Search Console verification meta tag

## Local development

```bash
npm install
npm run dev
```

## Build & Deploy (Cloudflare Workers Static Assets)

```bash
npm run build
# outputs pure static files to ./dist

# Deploy (requires wrangler logged in)
npm run deploy
# or
npx wrangler deploy
```

`wrangler.toml` serves `./dist` via Static Assets and runs `src/worker.ts` first (`run_worker_first`) so non-canonical hosts 301 to `https://bigballs.ooo`.

Workers Builds should deploy on push to `main`. If a build fails with a deleted/rolled build token, refresh the token under the Worker’s Builds settings, then retry the build (or run `npm run deploy` locally).

## Domain

Production target (canonical host): **https://bigballs.ooo**

`www.bigballs.ooo` (and other non-canonical hosts) permanently **301** to the apex via `src/worker.ts`, so Search Console does not classify www URLs as “Alternate page with proper canonical tag.”

CTA routes to: `sales@desertrich.com`

## Notes

- Static assets + thin Worker for host canonicalization (`run_worker_first`).
- Mobile-first, full-viewport Stream hero with atmospheric fades, vignette, grain, and subtle drift.
- No body copy — visual + single acquisition CTA + required disclaimer footer.
- `robots.txt` + Astro sitemap (`sitemap-index.xml`) point only at the apex host.
