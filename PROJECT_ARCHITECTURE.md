# Project Architecture — SEO Tools Base

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8, React Router DOM
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with class-based dark mode (`@custom-variant dark`)
- **Icons & Charts**: `lucide-react`, `recharts`
- **Validation**: `zod`
- **Testing**: Vitest, `@testing-library/react`, `jsdom`
- **Edge URL Fetcher**: Cloudflare Worker (`worker/src/index.js`)

## Directory Structure

```text
├── public/
│   ├── _redirects          # SPA fallback for Cloudflare Pages / Netlify
│   ├── favicon.svg         # Brand SVG icon
│   ├── robots.txt          # Crawler directives
│   └── sitemap.xml         # Canonical XML sitemap
├── seo-docs/               # Phase 8 SEO strategy & mapping docs
├── src/
│   ├── components/
│   │   ├── common/         # ToolLayout, ToolIcon, Toast
│   │   ├── layout/         # Header, Footer, Breadcrumbs
│   │   └── seo/            # SeoHead (meta tags, canonical, JSON-LD)
│   ├── config/             # Site configuration & env vars
│   ├── context/            # ThemeContext (light/dark mode)
│   ├── data/               # Tool metadata & 15 SEO articles/guides
│   ├── pages/              # HomePage, AllToolsPage, Blog/Guides, StaticPages, tools/*
│   ├── test/               # Vitest unit & UI tests
│   ├── tools/              # Pure calculation & validation engines (10 modules)
│   ├── types/              # TypeScript interfaces
│   └── utils/              # csvExport.ts, downloadFile.ts, seoHelpers.ts
└── worker/
    ├── src/index.js        # Hardened Cloudflare Worker URL fetcher
    └── wrangler.toml       # Wrangler configuration
```

## Code Splitting

All 10 tool pages are lazy-loaded via `React.lazy` in `src/App.tsx`, and `vite.config.ts` splits `react-vendor`, `charts` (`recharts`), and `icons` (`lucide-react`) into dedicated chunks.
