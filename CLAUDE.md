# CLAUDE.md

## Build & Run

```bash
npm run dev       # Dev server
npm run build     # Production build (static export to /out)
npm run lint      # ESLint
```

## Architecture

- Next.js 14 App Router with `output: 'export'` (fully static, no server)
- TypeScript strict mode, path alias `@/*` maps to `./src/*`
- CSS Modules for all component/page styling; global styles and CSS variables in `src/app/globals.css`
- Client components (`'use client'`) only where needed: Header, ContactForm, Testimonials

## Key Files

- `src/app/layout.tsx` — root layout, global metadata (OG, Twitter), JSON-LD structured data, preconnect hints
- `src/app/globals.css` — CSS variables (`--orange`, `--dark-gray`, `--light-gray`, `--max-width`), global button classes (`.btn-orange`, `.btn-outline`, `.btn-outline-white`)
- `next.config.js` — static export config, unoptimized images
- `public/` — static assets, `robots.txt`, `sitemap.xml`

## Conventions

- Pages are server components by default; only add `'use client'` when state/effects are needed
- Each page/component has a co-located `.module.css` file
- Responsive breakpoint: `768px`
- Brand colour is `#ff7a00` (orange)
- Font: Varela Round (Google Fonts, imported in `globals.css`)
- No testing framework is configured
- No CI/CD pipeline configured

## External Services

- Formspree (`formspree.io/f/xeekyldl`) for contact form
- Google Maps Embed on contact page
