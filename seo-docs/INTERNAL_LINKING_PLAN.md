# Internal Linking Plan — SEO Tools Base

## Hub-and-Spoke Architecture

1. **Primary Hub (`/`)** links to:
   - Popular Tools (`/meta-title-checker`, `/meta-description-checker`, `/keyword-density-checker`, `/serp-preview-tool`, `/schema-markup-generator`, `/seo-audit-checker`)
   - All Tools (`/tools`)
   - Category hubs & Latest Guides/Blog posts
2. **Tool Pages (`/tools` & 10 individual tools)**:
   - Every tool page uses `ToolLayout`, which links back to `/tools` and 3 related tools in the same or adjacent category.
   - Breadcrumbs link `Home → All Tools → [Tool Name]`.
3. **Educational Content (`/seo-guides` & `/blog`)**:
   - Every article includes a "Try Related SEO Tools" box linking directly to the relevant functional tool(s).
   - Every article includes a "Related Reading" section linking to 1–2 complementary articles.
4. **Footer & HTML Sitemap (`/sitemap`)**:
   - Footer links to all 10 tools, guides, blog, and legal pages.
   - `/sitemap` lists every route on the site in crawlable anchor tags.
