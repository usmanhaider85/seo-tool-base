# Changelog — SEO Tools Base

## [1.0.0] - 2026-12-09

### Added
- **Project Foundation**: Initialized Vite + React 19 + TypeScript + Tailwind CSS v4 + React Router + Zod + Recharts + Lucide React.
- **UI & Theme**: Responsive `Header` (with search modal & mobile hamburger), `Footer`, `Breadcrumbs`, `ToolLayout`, and `ThemeContext` (light/dark mode).
- **CSV Export Utility**: `src/utils/csvExport.ts` with UTF-8 BOM, RFC 4180 escaping, and spreadsheet formula-injection protection.
- **10 Functional SEO Tools**:
  - Meta Title Checker & Generator (`/meta-title-checker`)
  - Meta Description Checker & Generator (`/meta-description-checker`)
  - Keyword Density Checker (`/keyword-density-checker`)
  - SEO Word Counter & Content Analyzer (`/seo-word-counter`)
  - Google SERP Snippet Preview (`/serp-preview-tool`)
  - Robots.txt Generator & Tester (`/robots-txt-generator`)
  - XML Sitemap Generator (`/xml-sitemap-generator`)
  - Schema Markup Generator & Validator (`/schema-markup-generator`)
  - Open Graph & Social Meta Tag Generator (`/open-graph-generator`)
  - Website SEO Audit Checker (`/seo-audit-checker`)
- **Cloudflare Worker**: Hardened URL-fetching worker in `worker/src/index.js` with SSRF, DNS, redirect, size, timeout, and rate-limit protections.
- **Content & Pages**: 15 original SEO guides/blog articles, Homepage (13 sections), All Tools, About, Contact, Privacy Policy, Terms, Disclaimer, HTML Sitemap, and 404.
- **SEO & Documentation**: `SeoHead`, `public/robots.txt`, `public/sitemap.xml`, `public/_redirects`, `seo-docs/*`, and full project documentation.
- **Testing**: 17 Vitest unit and component tests passing.
