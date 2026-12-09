# SEO Implementation Plan — SEO Tools Base

## 1. Audit of `seo.md`

### Observations
- `seo.md` contains 176 lines of keyword groups organized around tool topics (`keyword density`, `seo word counter`, `seo word ana`, `google serp`, `robots txt`, `Social Meta Tag Generator`, `meta title ge`, `meta description checker`, `meta description gene`, `Open Graph`, `meta title`, `xml`, `xml sitemap`).
- **Duplicate groups found in `seo.md`**:
  - `Social Meta Tag Generator` (lines 66–74 and 118–126)
  - `meta title ge` (lines 75–84 and 136–143)
  - `Open Graph` (lines 105–117 and 165–175)
- **Truncated / UI-artifact entries**: `meta title ge - Google Search`, `meta description checker - Google Searc (cut off)`, `meta description gene - Google Search`, `meta title - Google Search`, `seo keyword analysis rapid index check (cut off)`.
- **Excluded third-party / out-of-scope keywords** (competitor brands or unrelated tools, not targeted on-page): `ahrefs`, `semrush`, `wordstream`, `small seo tools`, `smart seo tools`, `seo review tools`, `chatgpt`, `what is the best youtube tag generator`, `google serp api`, `google serp location changer`, `google serper`, `robots txt generator for blogger`, `xml full form`, `xml formatter`, `xml viewer`.
- **Pages without explicit `seo.md` groups**: Homepage (`/`), All Tools (`/tools`), Schema Markup Generator (`/schema-markup-generator`), legal/support pages (`/about`, `/contact`, `/privacy-policy`, `/terms`, `/disclaimer`, `/sitemap`, `/404`). Assigned by search intent without cannibalization.
- *Note: No search volumes, keyword difficulty, or ranking predictions are invented.*

---

## 2. Keyword-to-Page Mapping (Anti-Cannibalization)

| Route | Search Intent | Primary Keyword | Secondary & Long-Tail Keywords |
| --- | --- | --- | --- |
| `/` | Tool Platform / Discovery | `free seo tools` | `seo analyzer`, `seo tools online`, `website seo analyzer` |
| `/tools` | Directory | `all seo tools` | `free seo tools online`, `technical seo utilities` |
| `/meta-title-checker` | Transactional (Tool) | `meta title checker` | `meta title generator`, `meta title length checker`, `meta title character limit`, `meta title generator free` |
| `/meta-description-checker` | Transactional (Tool) | `meta description checker` | `meta description generator`, `meta description checker free`, `meta description checker online`, `meta description checker length`, `meta description generator free` |
| `/keyword-density-checker` | Transactional (Tool) | `keyword density checker` | `keyword density checker free`, `keyword density checker online`, `keyword density percentage`, `keyword density checker free tool` |
| `/seo-word-counter` | Transactional (Tool) | `seo word counter` | `seo word count`, `seo word count checker`, `seo keyword counter`, `word count seo tool`, `seo word analyzer` |
| `/serp-preview-tool` | Transactional (Tool) | `google serp simulator` | `google serp`, `meta title and description length checker`, `meta title and meta description length` |
| `/robots-txt-generator` | Transactional (Tool) | `robots txt generator` | `robots txt file generator`, `robots txt tester`, `robots txt checker`, `robots txt validator`, `robots txt generator free`, `robots txt disallow all` |
| `/xml-sitemap-generator` | Transactional (Tool) | `xml sitemap generator` | `xml sitemap checker`, `xml sitemap validator`, `xml sitemap url`, `xml to csv` |
| `/schema-markup-generator` | Transactional (Tool) | `schema markup generator` | `json-ld generator`, `schema markup validator` |
| `/open-graph-generator` | Transactional (Tool) | `open graph generator` | `social meta tags generator`, `social media meta tags generator`, `open graph tag generator`, `open graph meta tags`, `open graph preview`, `meta tags generator html`, `meta tags generator free` |
| `/seo-audit-checker` | Transactional (Tool) | `seo analyzer website` | `website seo audit checker`, `seo analyzer`, `seo keyword analytics`, `seo keyword analysis free` |
| `/seo-guides/how-to-write-seo-friendly-meta-titles` | Informational | `how to write seo-friendly meta titles` | `meta title`, `meta title character limit` |
| `/blog/what-is-keyword-density` | Informational | `keyword density` | `keyword density formula`, `keyword density in seo`, `keyword density meaning` |
| `/seo-guides/how-to-create-a-robots-txt-file` | Informational | `robots txt file` | `robots txt`, `how to create a robots.txt file` |
| `/seo-guides/what-is-an-xml-sitemap` | Informational | `xml sitemap` | `xml sitemap in seo`, `xml sitemap meaning`, `xml sitemap example` |
| `/blog/what-are-open-graph-meta-tags` | Informational | `open graph tags` | `open graph protocol`, `open graph image`, `open graph image size`, `open graph checker` |
| `/about`, `/contact`, `/privacy-policy`, `/terms`, `/disclaimer`, `/sitemap` | Navigational / Trust | Brand & page topic | No commercial tool keywords forced |
| `/404` | Error | Non-indexable (`noindex, nofollow`) | N/A |

---

## 3. Implementation Plan

1. **Tool Pages (Phase 2B)**: Enhance `ToolLayout.tsx` to render page-specific SEO educational sections (How It Works, Step-by-Step Usage, Practical Use Cases, and FAQs) for every tool without changing the functional tool UI, layout structure, or calculations.
2. **Homepage & Directory (Phase 2A & 2D)**: Refine titles, meta descriptions, and supporting copy to incorporate primary/secondary keywords naturally.
3. **Blog & Guides (Phase 2C)**: Enrich `articlesPart1.ts` and `articlesPart2.ts` with natural placement of informational `seo.md` keywords (`keyword density formula`, `keyword density meaning`, `robots txt file`, `xml sitemap in seo`, `xml sitemap example`, `open graph image size`, `open graph protocol`) and practical examples.
4. **Technical SEO & Validation (Phases 3–7)**: Audit all canonicals, `<title>` tags, meta descriptions, OG/X tags, JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`, `Article`, `BlogPosting`, `SoftwareApplication`), `robots.txt`, `sitemap.xml`, internal links, and run production build + automated SEO validation tests.
