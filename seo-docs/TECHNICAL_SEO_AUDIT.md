# Technical SEO Audit — SEO Tools Base

## Implemented Technical Controls

- **Unique `<title>` and `<meta name="description">`**: Managed per route via `src/components/seo/SeoHead.tsx`.
- **Self-Referencing Canonical URLs**: Every indexable route sets `<link rel="canonical" href="https://seotoolsbase.com/..." />`.
- **Indexing Directives**: Indexable pages set `index, follow`; `/404` and unmatched routes set `noindex, nofollow`.
- **Structured Data (JSON-LD)**:
  - Homepage: `Organization` + `WebSite` (with `SearchAction`).
  - Tool pages: `SoftwareApplication` (free `Offer` at `0 USD`, no fabricated ratings).
  - Guides & Blog posts: `Article` / `BlogPosting` with `datePublished`, `author`, `publisher`.
- **Crawlable Files**:
  - `public/robots.txt` allows crawling and references `https://seotoolsbase.com/sitemap.xml`.
  - `public/sitemap.xml` lists all 35 canonical HTTPS URLs.
  - `public/_redirects` configures SPA routing (`/* /index.html 200`) for Cloudflare Pages.
- **Heading Hierarchy**: One primary `<h1>` per page with logical `<h2>`/`<h3>` subsections.
