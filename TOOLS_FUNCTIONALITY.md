# Tools Functionality Reference — SEO Tools Base

| # | Tool | Route | Core Capabilities | Exports |
| --- | --- | --- | --- | --- |
| 1 | Meta Title Checker & Generator | `/meta-title-checker` | Character count, pixel-width estimate, desktop/mobile preview, empty/long/short warnings, keyword presence, template suggestions | CSV |
| 2 | Meta Description Checker & Generator | `/meta-description-checker` | Character count, pixel-width estimate, duplicate wording check, keyword check, HTML meta tag, template suggestions | CSV, Copy HTML |
| 3 | Keyword Density Checker | `/keyword-density-checker` | 1/2/3-word n-gram analysis, `(count / totalWords) * 100`, stop-word filter, frequency/A–Z sort, Recharts bar chart, in-text highlight | CSV, Copy Report |
| 4 | SEO Word Counter & Content Analyzer | `/seo-word-counter` | Words, chars (with/without spaces), sentences, paragraphs, avg sentence length, reading/speaking time, HTML H1–H6 tree, top words | CSV, Copy Report |
| 5 | Google SERP Snippet Preview | `/serp-preview-tool` | Live desktop/mobile SERP simulation, breadcrumb formatting, title & description pixel widths, truncation warnings | CSV, Copy HTML |
| 6 | Robots.txt Generator & Tester | `/robots-txt-generator` | Multi-group User-agent builder, Allow/Disallow, Crawl-delay, Sitemap, syntax validation, RFC 9309 longest-match URL tester | `robots.txt`, CSV |
| 7 | XML Sitemap Generator | `/xml-sitemap-generator` | Single & bulk URLs, lastmod/changefreq/priority, duplicate & invalid URL detection, 50,000 URL / 50 MB protocol checks | `sitemap.xml`, CSV |
| 8 | Schema Markup Generator & Validator | `/schema-markup-generator` | Organization, Article, BlogPosting, BreadcrumbList, Product, LocalBusiness, WebSite; JSON syntax & Schema.org property checks | `.json`, CSV, Copy `<script>` |
| 9 | Open Graph & Social Meta Tag Generator | `/open-graph-generator` | OG & X card tags, HTML attribute escaping, social card preview | `.html`, CSV, Copy HTML |
| 10 | Website SEO Audit Checker | `/seo-audit-checker` | Paste HTML + Live URL mode (via Worker), 12–13 checks across 5 categories, overall & category scores, Recharts chart, print view | CSV, JSON, Print |
