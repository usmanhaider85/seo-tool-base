import type { SeoToolMeta, ToolCategory } from '../types/seo';

export const TOOL_CATEGORIES: { name: ToolCategory; description: string }[] = [
  {
    name: 'Meta & SERP',
    description: 'Optimize page titles, meta descriptions, and search snippet appearance.',
  },
  {
    name: 'Content & Keywords',
    description: 'Analyze word counts, readability metrics, headings, and keyword density.',
  },
  {
    name: 'Crawling & Indexing',
    description: 'Generate and validate robots.txt directives and XML sitemaps.',
  },
  {
    name: 'Structured Data & Social',
    description: 'Build valid JSON-LD schema markup and Open Graph / X social meta tags.',
  },
  {
    name: 'Technical Audit',
    description: 'Run on-page technical SEO audits on live URLs or pasted HTML.',
  },
];

export const SEO_TOOLS: SeoToolMeta[] = [
  {
    id: 'meta-title-checker',
    name: 'Meta Title Checker & Generator',
    shortName: 'Meta Title Checker',
    route: '/meta-title-checker',
    category: 'Meta & SERP',
    description:
      'Measure title character length and estimated pixel width, check target keyword placement, preview desktop/mobile SERPs, and generate title ideas.',
    popular: true,
    iconName: 'Type',
  },
  {
    id: 'meta-description-checker',
    name: 'Meta Description Checker & Generator',
    shortName: 'Meta Description Checker',
    route: '/meta-description-checker',
    category: 'Meta & SERP',
    description:
      'Check meta description length, pixel width, duplicate wording, and target keyword usage with live snippet previews and HTML tag export.',
    popular: true,
    iconName: 'AlignLeft',
  },
  {
    id: 'keyword-density-checker',
    name: 'Keyword Density Checker',
    shortName: 'Keyword Density',
    route: '/keyword-density-checker',
    category: 'Content & Keywords',
    description:
      'Calculate 1-word, 2-word, and 3-word phrase frequencies and density percentages with stop-word filtering, charts, and in-text highlighting.',
    popular: true,
    iconName: 'Hash',
  },
  {
    id: 'seo-word-counter',
    name: 'SEO Word Counter & Content Analyzer',
    shortName: 'SEO Word Counter',
    route: '/seo-word-counter',
    category: 'Content & Keywords',
    description:
      'Count words, characters, sentences, and paragraphs, estimate reading/speaking time, and inspect HTML heading structures.',
    popular: false,
    iconName: 'FileText',
  },
  {
    id: 'serp-preview-tool',
    name: 'Google SERP Snippet Preview',
    shortName: 'SERP Preview Tool',
    route: '/serp-preview-tool',
    category: 'Meta & SERP',
    description:
      'Simulate how your URL, page title, and meta description may appear on desktop and mobile search results with truncation warnings.',
    popular: true,
    iconName: 'Search',
  },
  {
    id: 'robots-txt-generator',
    name: 'Robots.txt Generator & Tester',
    shortName: 'Robots.txt Generator',
    route: '/robots-txt-generator',
    category: 'Crawling & Indexing',
    description:
      'Build multi-group robots.txt files with user-agent rules, crawl-delay, and sitemap directives, validate syntax, and test URL paths.',
    popular: false,
    iconName: 'Bot',
  },
  {
    id: 'xml-sitemap-generator',
    name: 'XML Sitemap Generator',
    shortName: 'XML Sitemap Generator',
    route: '/xml-sitemap-generator',
    category: 'Crawling & Indexing',
    description:
      'Create standards-compliant XML sitemaps from single or bulk URLs with duplicate detection, validation, and 50,000-URL limit checks.',
    popular: false,
    iconName: 'Network',
  },
  {
    id: 'schema-markup-generator',
    name: 'Schema Markup Generator & Validator',
    shortName: 'Schema Generator',
    route: '/schema-markup-generator',
    category: 'Structured Data & Social',
    description:
      'Generate and validate JSON-LD structured data for Organization, Article, BlogPosting, BreadcrumbList, Product, LocalBusiness, and WebSite.',
    popular: true,
    iconName: 'Code2',
  },
  {
    id: 'open-graph-generator',
    name: 'Open Graph & Social Meta Tag Generator',
    shortName: 'Open Graph Generator',
    route: '/open-graph-generator',
    category: 'Structured Data & Social',
    description:
      'Generate escaped Open Graph and X (Twitter) card meta tags with live social card previews and downloadable HTML snippets.',
    popular: false,
    iconName: 'Share2',
  },
  {
    id: 'seo-audit-checker',
    name: 'Website SEO Audit Checker',
    shortName: 'SEO Audit Checker',
    route: '/seo-audit-checker',
    category: 'Technical Audit',
    description:
      'Run a comprehensive on-page SEO audit on a live URL or pasted HTML to inspect headings, meta tags, canonicals, links, images, and schema.',
    popular: true,
    iconName: 'ShieldCheck',
    badge: 'Flagship',
  },
];
