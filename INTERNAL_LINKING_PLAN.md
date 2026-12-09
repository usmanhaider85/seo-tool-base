# Internal Linking Plan — SEO Tools Base

## 1. Site-Wide Navigation & Crawl Paths
- **Header (`Header.tsx`)**: Links to `/`, `/tools`, `/seo-guides`, `/blog`, `/about`, `/contact`, plus interactive tool search.
- **Footer (`Footer.tsx`)**: Links to all 10 tools, `/tools`, `/seo-guides`, `/blog`, `/about`, `/contact`, `/privacy-policy`, `/terms`, `/disclaimer`, and `/sitemap`.
- **HTML Sitemap (`/sitemap`)**: Lists every indexable route on the site in plain HTML anchor tags.

## 2. Hub-and-Spoke Tool & Content Clusters
- **Homepage (`/`)**: Links directly to Popular Tools, All 10 SEO Tools, Tool Category hubs, and Latest SEO Guides & Articles.
- **Tool Pages (`ToolLayout.tsx`)**:
  - Breadcrumbs: `Home → All Tools → [Tool Name]`
  - **Related SEO Guides & Articles** section linking each tool to 2 relevant informational guides/posts.
  - **Related SEO Tools** section linking to 3 complementary tools in the same or adjacent category.
- **Blog & SEO Guides (`ArticleDetailPage.tsx`)**:
  - Breadcrumbs: `Home → [SEO Guides | Blog] → [Article Title]`
  - **Try Related SEO Tools** callout linking directly to the relevant functional tool(s).
  - **Related Reading** section linking to 1–2 complementary articles.

## 3. Anchor Text Guidelines
- Use natural, descriptive anchor text matching the destination page’s topic (e.g., `"How to Write SEO-Friendly Meta Titles"`, `"Keyword Density Checker"`).
- Avoid repetitive exact-match keyword links or forced links on legal/404 pages.
