import type { SeoArticle } from '../types/seo';

export const ARTICLES_PART_2: SeoArticle[] = [
  {
    slug: 'what-is-schema-markup',
    title: 'What Is Schema Markup and Why Does It Matter for SEO?',
    metaDescription:
      'Learn what Schema.org structured data is, how it helps search engines interpret entities on your page, and common schema types to use.',
    category: 'Structured Data',
    kind: 'guide',
    publishedAt: '2026-12-09',
    author: 'SEO Tools Base Editorial Team',
    readingTimeMinutes: 5,
    excerpt:
      'An introduction to Schema.org vocabulary and how structured data clarifies organizations, articles, products, and breadcrumbs.',
    introduction:
      'Schema markup is a standardized vocabulary (maintained at Schema.org) that you add to your HTML so search engines can understand specific entities on a page—such as an Organization, Article, Product, or BreadcrumbList.',
    sections: [
      {
        heading: 'How Structured Data Helps Search Engines',
        level: 2,
        paragraphs: [
          'While crawlers can read plain text, structured data removes ambiguity. It explicitly identifies who published an article, when it was published, or what a product’s SKU and price are.',
          'Note that valid schema markup does not guarantee rich results; search engines decide when to show enhanced snippets based on policy compliance and query relevance.',
        ],
      },
    ],
    relatedToolRoutes: ['/schema-markup-generator', '/seo-audit-checker'],
    relatedSlugs: ['how-to-use-json-ld-structured-data'],
    officialReferences: [
      {
        label: 'Schema.org Official Vocabulary',
        url: 'https://schema.org/',
      },
    ],
  },
  {
    slug: 'how-to-use-json-ld-structured-data',
    title: 'How to Use JSON-LD Structured Data on Your Website',
    metaDescription:
      'Learn how to implement JSON-LD script blocks cleanly in your HTML head or body without altering visible page layout.',
    category: 'Structured Data',
    kind: 'guide',
    publishedAt: '2026-12-09',
    author: 'SEO Tools Base Editorial Team',
    readingTimeMinutes: 5,
    excerpt:
      'Why JSON-LD is the preferred structured data format and how to validate syntax before publishing.',
    introduction:
      'JSON-LD (JavaScript Object Notation for Linked Data) lets you embed Schema.org metadata inside a <script type="application/ld+json"> block, keeping your structured data separate from your HTML presentation.',
    sections: [
      {
        heading: 'Example Organization JSON-LD Block',
        level: 2,
        paragraphs: [
          'Place your JSON-LD block inside the <head> or <body> of your page and validate that it parses as strict JSON with no trailing commas.',
        ],
        codeExample:
          '<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "SEO Tools Base",\n  "url": "https://seotoolsbase.com"\n}\n</script>',
      },
    ],
    relatedToolRoutes: ['/schema-markup-generator', '/seo-audit-checker'],
    relatedSlugs: ['what-is-schema-markup'],
    officialReferences: [
      {
        label: 'Google Search Central: Intro to Structured Data',
        url: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data',
      },
    ],
  },
  {
    slug: 'what-are-open-graph-meta-tags',
    title: 'What Are Open Graph Meta Tags? Social Sharing Guide',
    metaDescription:
      'Understand og:title, og:description, og:image, og:url, and X card tags so your links look clean when shared on social platforms.',
    category: 'Social & Metadata',
    kind: 'blog',
    publishedAt: '2026-12-09',
    author: 'SEO Tools Base Editorial Team',
    readingTimeMinutes: 4,
    excerpt:
      'How Open Graph and X card tags control link previews across social networks and messaging apps.',
    introduction:
      'Open Graph (OG) meta tags—defined by the Open Graph protocol—tell social platforms and messaging apps which title, description, URL, and preview image to display when someone shares a link from your website.',
    sections: [
      {
        heading: 'Essential Open Graph Tags & Recommended Image Size',
        level: 2,
        paragraphs: [
          'Every shareable page should include at least the four core Open Graph properties: og:title, og:type, og:image, and og:url, alongside og:description and X (Twitter) card metadata. For the Open Graph image size, 1200×630 pixels (1.91:1 aspect ratio) provides crisp previews across major social feeds. You can verify your markup with an Open Graph checker or our Open Graph Generator.',
        ],
        codeExample:
          '<meta property="og:title" content="SEO Tools Base" />\n<meta property="og:type" content="website" />\n<meta property="og:url" content="https://seotoolsbase.com/" />\n<meta property="og:image" content="https://seotoolsbase.com/og-preview.png" />',
      },
    ],
    relatedToolRoutes: ['/open-graph-generator', '/seo-audit-checker'],
    relatedSlugs: ['how-to-write-seo-friendly-meta-titles'],
    officialReferences: [
      {
        label: 'The Open Graph Protocol',
        url: 'https://ogp.me/',
      },
    ],
  },
  {
    slug: 'how-to-optimize-website-images-for-seo',
    title: 'How to Optimize Website Images for SEO and Accessibility',
    metaDescription:
      'Practical image SEO checklist covering descriptive alt text, filenames, modern formats like WebP, and avoiding layout shifts.',
    category: 'On-Page SEO',
    kind: 'blog',
    publishedAt: '2026-12-09',
    author: 'SEO Tools Base Editorial Team',
    readingTimeMinutes: 5,
    excerpt:
      'Improve accessibility, page speed, and image search visibility with clean alt attributes and sizing.',
    introduction:
      'Images make articles easier to understand, but unoptimized images can slow down page loads and leave screen-reader users without context. Good image SEO aligns accessibility with performance.',
    sections: [
      {
        heading: 'Image Optimization Checklist',
        level: 2,
        paragraphs: [
          'Apply these practices to every meaningful image on your site:',
        ],
        bullets: [
          'Write concise, descriptive alt attributes that explain what the image shows.',
          'Use descriptive filenames (e.g., xml-sitemap-diagram.webp instead of IMG_1024.png).',
          'Compress images and serve modern formats like WebP or AVIF.',
          'Set explicit width and height attributes to prevent Cumulative Layout Shift (CLS).',
        ],
      },
    ],
    relatedToolRoutes: ['/seo-audit-checker'],
    relatedSlugs: ['how-to-improve-website-technical-seo'],
    officialReferences: [
      {
        label: 'Google Search Central: Image SEO Best Practices',
        url: 'https://developers.google.com/search/docs/appearance/google-images',
      },
    ],
  },
  {
    slug: 'how-to-improve-website-technical-seo',
    title: 'How to Improve Website Technical SEO: A Practical Checklist',
    metaDescription:
      'Strengthen your technical SEO foundation with HTTPS, canonical URLs, clean heading hierarchy, mobile viewports, and crawlable navigation.',
    category: 'Technical SEO',
    kind: 'guide',
    publishedAt: '2026-12-09',
    author: 'SEO Tools Base Editorial Team',
    readingTimeMinutes: 6,
    excerpt:
      'A step-by-step technical checklist covering HTTPS, canonicalization, mobile readiness, and crawlability.',
    introduction:
      'Technical SEO ensures search engines can access, crawl, render, and index your pages without friction. Fixing foundational technical issues unlocks the value of your content.',
    sections: [
      {
        heading: 'Core Technical Checks',
        level: 2,
        paragraphs: [
          'Prioritize these high-impact technical fundamentals across every template on your site:',
        ],
        bullets: [
          'Serve all pages over HTTPS with consistent canonical URLs.',
          'Include a responsive <meta name="viewport" content="width=device-width, initial-scale=1.0" /> tag.',
          'Verify that indexable pages do not carry accidental noindex directives.',
          'Maintain a clean XML sitemap and accurate robots.txt file.',
          'Use semantic HTML landmarks and one primary H1 per page.',
        ],
      },
    ],
    relatedToolRoutes: ['/seo-audit-checker', '/robots-txt-generator', '/xml-sitemap-generator'],
    relatedSlugs: ['how-to-conduct-a-basic-website-seo-audit', 'what-is-seo-and-how-does-it-work'],
    officialReferences: [
      {
        label: 'Google Search Central: Crawling and Indexing',
        url: 'https://developers.google.com/search/docs/crawling-indexing',
      },
    ],
  },
  {
    slug: 'how-to-conduct-a-basic-website-seo-audit',
    title: 'How to Conduct a Basic Website SEO Audit',
    metaDescription:
      'Learn how to inspect a webpage’s HTTP status, title tag, meta description, headings, canonicals, images, and structured data in minutes.',
    category: 'Technical SEO',
    kind: 'blog',
    publishedAt: '2026-12-09',
    author: 'SEO Tools Base Editorial Team',
    readingTimeMinutes: 6,
    excerpt:
      'A structured workflow for auditing individual landing pages and identifying high-priority fixes.',
    introduction:
      'You do not need expensive enterprise software to catch the most common on-page SEO issues. A systematic page audit checks metadata, heading structure, indexability signals, and media attributes.',
    sections: [
      {
        heading: '5-Minute Page Audit Workflow',
        level: 2,
        paragraphs: [
          'Run your page URL or HTML through our Website SEO Audit Checker and review items by priority:',
        ],
        bullets: [
          'High Priority: HTTP 200 status, non-empty <title>, single <h1>, mobile viewport, and no unintended noindex.',
          'Medium Priority: Meta description length, canonical link tag, image alt attributes, and valid JSON-LD.',
          'Low Priority: Sequential heading hierarchy, Open Graph tags, and internal link coverage.',
        ],
      },
    ],
    relatedToolRoutes: ['/seo-audit-checker', '/meta-title-checker', '/meta-description-checker'],
    relatedSlugs: ['how-to-improve-website-technical-seo', 'common-seo-mistakes-website-owners-should-avoid'],
    officialReferences: [
      {
        label: 'Google Search Central: Debugging Drops & Crawling',
        url: 'https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops',
      },
    ],
  },
  {
    slug: 'common-seo-mistakes-website-owners-should-avoid',
    title: 'Common SEO Mistakes Website Owners Should Avoid',
    metaDescription:
      'Avoid frequent SEO pitfalls like duplicate titles, accidental noindex tags, broken internal links, missing alt text, and thin content.',
    category: 'SEO Fundamentals',
    kind: 'blog',
    publishedAt: '2026-12-09',
    author: 'SEO Tools Base Editorial Team',
    readingTimeMinutes: 5,
    excerpt:
      'Eight avoidable technical and content mistakes that quietly hold back organic visibility.',
    introduction:
      'Many website owners spend hours on advanced tactics while overlooking simple technical or on-page mistakes that prevent pages from being indexed or understood properly.',
    sections: [
      {
        heading: 'Mistakes to Check Today',
        level: 2,
        paragraphs: [
          'Review your site for these common issues:',
        ],
        bullets: [
          'Leaving staging noindex tags or robots.txt Disallow: / rules in place after launch.',
          'Using identical title tags and meta descriptions across dozens of pages.',
          'Publishing pages with multiple H1s or no H1 at all.',
          'Forgetting canonical tags when URLs have query parameters.',
          'Stuffing keywords unnaturally instead of answering the user’s question.',
        ],
      },
    ],
    relatedToolRoutes: ['/seo-audit-checker', '/robots-txt-generator', '/meta-title-checker'],
    relatedSlugs: ['how-to-conduct-a-basic-website-seo-audit', 'what-is-seo-and-how-does-it-work'],
    officialReferences: [
      {
        label: 'Google Search Essentials',
        url: 'https://developers.google.com/search/docs/essentials',
      },
    ],
  },
];
