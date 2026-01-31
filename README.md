# The Translation Pros

Marketing website for Translation Pros, a professional translation and localisation service based in Carrick-on-Suir, Co. Tipperary, Ireland. Founded in 2016 by Penelope Eades Alvarez.

## Tech Stack

- **Next.js 14** (App Router, static export)
- **React 18** + **TypeScript 5**
- **CSS Modules** for scoped styling
- **Formspree** for contact form submissions
- **Google Fonts** (Varela Round)

## Getting Started

```bash
npm install
npm run dev       # Development server at localhost:3000
npm run build     # Static export to /out
npm run lint      # ESLint
```

The site is configured for static export (`output: 'export'` in `next.config.js`). The build output in `/out` can be deployed to any static host.

## Project Structure

```
src/
  app/
    layout.tsx              # Root layout, global metadata, JSON-LD
    page.tsx                # Home page
    about/page.tsx          # About / bio page
    services/page.tsx       # Services grid
    contact/page.tsx        # Contact info + Google Map
    privacy-policy/page.tsx # Privacy policy
    cookie-policy/page.tsx  # Cookie policy
    globals.css             # CSS variables, global styles, button classes
  components/
    Header.tsx              # Sticky nav with mobile hamburger menu
    Footer.tsx              # 4-column footer with links and ITIA badge
    ContactForm.tsx         # Formspree-powered contact form
    Testimonials.tsx        # Auto-rotating testimonial carousel
    CtaBar.tsx              # Reusable orange call-to-action banner
public/
  images/                   # All site images (logos, heroes, services, testimonials)
  robots.txt
  sitemap.xml
```

## Design Tokens

Defined in `globals.css`:

| Variable        | Value     |
|-----------------|-----------|
| `--orange`      | `#ff7a00` |
| `--dark-gray`   | `#4B4F58` |
| `--light-gray`  | `#F5F5F5` |
| `--max-width`   | `1240px`  |

Responsive breakpoint at `768px`.

## SEO

- Per-page meta descriptions and OpenGraph/Twitter card metadata
- JSON-LD structured data (LocalBusiness + TranslationService) in root layout
- Static `robots.txt` and `sitemap.xml` in `/public`
- Google Fonts preconnect hints

## External Services

- **Formspree** (`formspree.io/f/xeekyldl`) — contact form backend
- **Google Maps Embed** — location map on contact page
