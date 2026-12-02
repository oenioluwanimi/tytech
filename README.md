# TY Tech: storefront

A static, SEO-first storefront for **TY Tech**, a store for modern gadgets and precision instruments. Built with Astro 5, React islands, GSAP + Lenis motion, and a Three.js hero.

## Quick start

Requires Node 18.20+ (Node 22 LTS recommended).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-checks, then builds static HTML to dist/
npm run preview   # serve the production build
```

Set `SITE_URL` (see `.env.example`) to the production domain before deploying. It drives canonical URLs, Open Graph tags, JSON-LD and the sitemap.

## Project structure

```
src/
├── config/          site.ts (business facts), navigation.ts (menus)
├── data/            products.json, categories.json, the catalogue
├── content.config.ts  zod schemas for the catalogue (validated at build)
├── lib/             pure helpers: catalog queries, image URLs, JSON-LD builders, icons, formatting
├── stores/          quote.ts, quote-list state shared between React islands (nanostores, persisted)
├── scripts/         motion.ts (Lenis + GSAP system), signal-field.ts (Three.js hero)
├── styles/          tokens.css (design tokens), global.css (reset + motion guards)
├── layouts/         BaseLayout.astro, the single page shell
├── components/
│   ├── ui/          primitives: Button, Section, Container, SectionHeader, Picture, Icon, Logo, Carousel, StatList
│   ├── layout/      GlobalNav, SubNav, ShopSubNav, Breadcrumbs, Footer
│   ├── seo/         Seo.astro: meta, Open Graph, Twitter, canonical, JSON-LD
│   ├── sections/    page-level compositions: SignalHero, ProductTile, DuoTiles, CategoryRail, EditorialBand, PromiseList, PageIntro, NewsletterForm
│   ├── product/     ProductCard, ProductGrid, Highlights, SpecSheet
│   └── islands/     React: QuoteButton, QuoteDrawer, EnquiryPanel, QuantityStepper
└── pages/           routes: /, /shop, /shop/[category], /products/[slug], /about, /support, 404, robots.txt
```

## Conventions

- **Tokens, not values.** Colours, type scale, spacing, radii and easing live in `styles/tokens.css`. Components reference variables only.
- **Surfaces carry context.** `<Section surface="dark">` sets `data-surface`, and buttons, links and carousels adapt automatically. Don't pass "onDark" props.
- **Motion is declarative.** Add `data-reveal`, `data-reveal-group`, `data-split`, `data-zoom`, `data-parallax` or `data-count` to markup. `scripts/motion.ts` handles everything else, including reduced motion and a no-JS fallback.
- **One source per fact.** Delivery, return window and warranty come from `site.commerce` (via `lib/policy.ts`), so the promises strip, the FAQ answers and the FAQ schema can never disagree.
- **Islands only where state lives.** The quote list and the enquiry panel are React. Everything else ships as zero-JS HTML.

## Adding a product

Add an entry to `src/data/products.json`. The schema in `content.config.ts` validates it at build time. The product page, category listing, sitemap entry and Product JSON-LD are all generated automatically. `image.src` accepts an Unsplash photo id or any URL or `/public` path. Swap in real product photography by changing `src` (or `lib/images.ts` for a different CDN).

## SEO checklist (built in)

- Static HTML for every page, with one `h1` and semantic landmarks
- Per-page title, description, canonical and Open Graph/Twitter cards
- JSON-LD: Organization, WebSite, Product + Offer, BreadcrumbList, ItemList, FAQPage
- `sitemap-index.xml` and `robots.txt` generated at build time
- Responsive `srcset` images with fixed aspect ratios (no layout shift); the hero image loads with high priority
- The WebGL hero loads on idle and is decorative only (`aria-hidden`)

## Before launch

- Replace the representative photography with official product renders, and set the real phone and WhatsApp numbers.
- Set `site.contact`, `site.social`, `site.contact.whatsapp` (enquiries open WhatsApp when set, email otherwise) and `site.forms.newsletter`.
- Set `SITE_URL`.
