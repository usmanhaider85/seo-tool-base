export interface ToolSeoContent {
  toolId: string;
  seoTitle: string;
  seoDescription: string;
  howItWorks: string;
  steps: string[];
  useCases: string[];
  faqs: { question: string; answer: string }[];
  relatedGuidePaths: { label: string; to: string }[];
}

export const TOOL_SEO_CONTENT: Record<string, ToolSeoContent> = {
  'meta-title-checker': {
    toolId: 'meta-title-checker',
    seoTitle: 'Meta Title Checker & Generator Free | Length & Pixel Width Tool | SEO Tools Base',
    seoDescription:
      'Use our free meta title checker and meta title generator to test character limits, estimate SERP pixel width, check target keywords, and export results as CSV.',
    howItWorks:
      'This free meta title checker and meta title generator evaluates your HTML title tag in real time. It counts characters, estimates rendered pixel width (~580–600px desktop display range), checks target keyword placement, and generates template-based title ideas you can refine and export.',
    steps: [
      'Enter your proposed page title into the Meta Title input field.',
      'Optionally add a target keyword and brand name to check keyword placement and generate title variations.',
      'Toggle between Desktop and Mobile previews to inspect how your headline may wrap or truncate.',
      'Apply a suggested title or export your analysis to CSV for team review.',
    ],
    useCases: [
      'Checking meta title character limits before publishing new blog posts or landing pages.',
      'Auditing existing page titles to spot overly short, empty, or truncated headlines.',
      'Brainstorming alternative title formats using our free meta title generator templates.',
    ],
    faqs: [
      {
        question: 'What is the recommended meta title character limit?',
        answer:
          'Most search engines display roughly 50–60 characters (~580–600 pixels) on desktop before truncating. Keeping your core topic near the start helps preserve clarity on both desktop and mobile.',
      },
      {
        question: 'Does this meta title length checker guarantee Google will display my exact title?',
        answer:
          'No. Search engines sometimes rewrite title links using H1 headings or anchor text depending on the user’s query.',
      },
    ],
    relatedGuidePaths: [
      {
        label: 'How to Write SEO-Friendly Meta Titles',
        to: '/seo-guides/how-to-write-seo-friendly-meta-titles',
      },
      {
        label: 'How to Write Effective Meta Descriptions',
        to: '/seo-guides/how-to-write-effective-meta-descriptions',
      },
    ],
  },

  'meta-description-checker': {
    toolId: 'meta-description-checker',
    seoTitle: 'Meta Description Checker & Free Generator Online | SEO Tools Base',
    seoDescription:
      'Check meta description length, pixel width, duplicate wording, and target keyword usage with our free online meta description checker and generator.',
    howItWorks:
      'Our online meta description checker measures both character count and estimated pixel width (against typical ~920px desktop and ~680px mobile limits). It also flags repeated non-stop words, verifies target keyword inclusion, and outputs a ready-to-paste HTML meta tag.',
    steps: [
      'Paste or write your meta description in the text box.',
      'Enter an optional target keyword and page topic to check keyword presence and generate free meta description templates.',
      'Review desktop and mobile snippet previews and resolve any length or repetition warnings.',
      'Copy the escaped HTML meta tag or export your findings as CSV.',
    ],
    useCases: [
      'Validating meta description length across product, category, and article templates.',
      'Detecting accidental keyword repetition before publishing.',
      'Drafting concise summaries quickly with built-in meta description generator templates.',
    ],
    faqs: [
      {
        question: 'How long should a meta description be?',
        answer:
          'Aim for 140–160 characters on desktop and front-load the key takeaway within the first 120 characters for narrower mobile viewports.',
      },
      {
        question: 'Are meta descriptions a direct ranking factor?',
        answer:
          'No, but a clear, accurate meta description helps searchers understand what your page offers before clicking.',
      },
    ],
    relatedGuidePaths: [
      {
        label: 'How to Write Effective Meta Descriptions',
        to: '/seo-guides/how-to-write-effective-meta-descriptions',
      },
      {
        label: 'Common SEO Mistakes Website Owners Should Avoid',
        to: '/blog/common-seo-mistakes-website-owners-should-avoid',
      },
    ],
  },

  'keyword-density-checker': {
    toolId: 'keyword-density-checker',
    seoTitle: 'Keyword Density Checker Free Online Tool | Percentage & Phrase Analyzer',
    seoDescription:
      'Free online keyword density checker tool to calculate 1-word, 2-word, and 3-word phrase percentages using the exact keyword density formula with charts and CSV export.',
    howItWorks:
      'This free keyword density checker normalizes punctuation and casing, tokenizes your text, and calculates exact percentages using the keyword density formula: (Occurrences ÷ Total Words) × 100. You can filter stop words, inspect 1- to 3-word phrases, highlight terms in context, and view frequency charts.',
    steps: [
      'Paste your draft article, landing page copy, or product description into the content box.',
      'Enter a target keyword or phrase to measure its exact occurrence count and keyword density percentage.',
      'Switch between 1-word, 2-word, and 3-word phrase tabs and toggle stop-word filtering.',
      'Click Highlight on any phrase to inspect its distribution in the text, or export the full table to CSV.',
    ],
    useCases: [
      'Spotting unintended word repetition or keyword stuffing during editorial review.',
      'Checking whether primary and secondary terms appear naturally in long-form guides.',
      'Exporting n-gram phrase frequency tables for content audits.',
    ],
    faqs: [
      {
        question: 'What is a good keyword density percentage in SEO?',
        answer:
          'There is no fixed ideal percentage. Focus on natural readability—use keyword density to catch obvious gaps or over-repetition rather than targeting a rigid number.',
      },
      {
        question: 'How are 2-word and 3-word phrases counted?',
        answer:
          'Multi-word phrases are counted using an overlapping sliding window across consecutive word tokens and divided by total words.',
      },
    ],
    relatedGuidePaths: [
      {
        label: 'What Is Keyword Density? Formula & Best Practices',
        to: '/blog/what-is-keyword-density',
      },
      {
        label: 'How to Use Keywords Naturally in Content',
        to: '/blog/how-to-use-keywords-naturally-in-content',
      },
    ],
  },

  'seo-word-counter': {
    toolId: 'seo-word-counter',
    seoTitle: 'SEO Word Counter & Content Analyzer | Word Count & Heading Checker',
    seoDescription:
      'Free SEO word counter and word analyzer to count words, characters, sentences, paragraphs, reading time, keyword frequency, and HTML H1–H6 heading structure.',
    howItWorks:
      'Our SEO word counter works with both plain text and pasted HTML. When HTML is detected, it extracts the H1–H6 heading hierarchy, strips markup tags cleanly, and computes word count, character counts, sentence averages, reading/speaking time, and top frequent words.',
    steps: [
      'Paste plain text or raw HTML markup into the editor.',
      'Review real-time word count, character counts (with and without spaces), sentence count, and paragraph count.',
      'Inspect the HTML Heading Structure panel to verify H1–H6 nesting.',
      'Copy the summary report or export metrics, headings, and top words to CSV.',
    ],
    useCases: [
      'Checking article length, reading time, and average sentence length for readability.',
      'Auditing pasted HTML drafts for missing H1s or skipped heading levels.',
      'Reviewing top recurring terms without leaving your browser.',
    ],
    faqs: [
      {
        question: 'Does a higher SEO word count guarantee better rankings?',
        answer:
          'No. Search engines reward helpful, complete answers rather than arbitrary word counts. Write as much as needed to cover the topic clearly.',
      },
    ],
    relatedGuidePaths: [
      {
        label: 'How to Use Keywords Naturally in Content',
        to: '/blog/how-to-use-keywords-naturally-in-content',
      },
      {
        label: 'What Is Keyword Density?',
        to: '/blog/what-is-keyword-density',
      },
    ],
  },

  'serp-preview-tool': {
    toolId: 'serp-preview-tool',
    seoTitle: 'Google SERP Simulator & Snippet Preview Tool | SEO Tools Base',
    seoDescription:
      'Simulate desktop and mobile search snippets with our free Google SERP simulator. Check meta title and meta description length, pixel widths, and display URLs.',
    howItWorks:
      'This Google SERP simulator combines your page URL, title tag, and meta description into a live visual preview for desktop and mobile viewports, flagging potential pixel-width truncation before you publish.',
    steps: [
      'Enter your canonical page URL to preview the formatted breadcrumb display.',
      'Type your page title and meta description while watching the character and pixel-width counters.',
      'Switch between Desktop and Mobile views to check for truncation warnings.',
      'Copy the generated HTML metadata or export your snippet specs to CSV.',
    ],
    useCases: [
      'Testing meta title and meta description length together before launching new pages.',
      'Checking how URL slugs appear in search breadcrumb paths.',
      'Sharing snippet mockups and CSV specs with writers and clients.',
    ],
    faqs: [
      {
        question: 'Is this Google SERP simulator an exact guarantee of how Google will render my page?',
        answer:
          'It is a visual simulation based on typical pixel-width thresholds. Actual search results vary by device, query terms, and dynamic snippet rewrites.',
      },
    ],
    relatedGuidePaths: [
      {
        label: 'How to Write SEO-Friendly Meta Titles',
        to: '/seo-guides/how-to-write-seo-friendly-meta-titles',
      },
      {
        label: 'How to Write Effective Meta Descriptions',
        to: '/seo-guides/how-to-write-effective-meta-descriptions',
      },
    ],
  },

  'robots-txt-generator': {
    toolId: 'robots-txt-generator',
    seoTitle: 'Robots.txt Generator & Tester Free | File Validator | SEO Tools Base',
    seoDescription:
      'Create, validate, and test robots.txt files free. Build User-agent Allow/Disallow rules, add Sitemap directives, and test URL paths against RFC 9309 rules.',
    howItWorks:
      'Our free robots.txt generator and tester builds multi-group directives for User-agent, Allow, Disallow, Crawl-delay, and Sitemap. Its built-in robots.txt tester evaluates any URL path using RFC 9309 longest-match specificity and explains which rule matched.',
    steps: [
      'Enter your website domain and XML sitemap URL(s).',
      'Configure one or more User-agent rule groups with Allow and Disallow paths.',
      'Review syntax validation messages and test specific URLs in the URL Tester panel.',
      'Copy the output, download robots.txt, or export your rules and test results to CSV.',
    ],
    useCases: [
      'Creating a clean robots.txt file for a new website or staging environment.',
      'Testing whether a specific path (such as /admin/ or /public/) is allowed or blocked for Googlebot.',
      'Validating sitemap URL formatting and crawl-delay compatibility.',
    ],
    faqs: [
      {
        question: 'Can I use robots.txt disallow all to hide private pages?',
        answer:
          'No. robots.txt is not a security or access-control mechanism. Publicly visible robots.txt files only guide compliant crawlers—use authentication or noindex headers for sensitive pages.',
      },
    ],
    relatedGuidePaths: [
      {
        label: 'How to Create a Robots.txt File (With Examples)',
        to: '/seo-guides/how-to-create-a-robots-txt-file',
      },
      {
        label: 'What Is an XML Sitemap?',
        to: '/seo-guides/what-is-an-xml-sitemap',
      },
    ],
  },

  'xml-sitemap-generator': {
    toolId: 'xml-sitemap-generator',
    seoTitle: 'XML Sitemap Generator & Validator | Create sitemap.xml | SEO Tools Base',
    seoDescription:
      'Free XML sitemap generator and checker to create valid sitemap.xml files from single or bulk URLs, detect duplicates, and export URLs to CSV.',
    howItWorks:
      'This XML sitemap generator validates http:// and https:// URLs, removes duplicates, escapes special XML characters, and formats a standards-compliant <urlset> document while checking the 50,000-URL and 50 MB protocol limits.',
    steps: [
      'Set optional default lastmod, changefreq, and priority values.',
      'Add individual URLs or paste a bulk list of canonical URLs (one per line).',
      'Review any skipped invalid or duplicate URLs in the validation notice.',
      'Copy the XML, download sitemap.xml, or export your URL list to CSV.',
    ],
    useCases: [
      'Generating a clean sitemap.xml file for static sites, portfolios, and small-to-medium web apps.',
      'Validating bulk URL lists for duplicates or malformed protocols before submission.',
      'Converting a sitemap URL inventory into a CSV spreadsheet.',
    ],
    faqs: [
      {
        question: 'Does this XML sitemap generator crawl my website automatically?',
        answer:
          'No. It builds a valid XML sitemap directly from the URLs you supply in your browser.',
      },
    ],
    relatedGuidePaths: [
      {
        label: 'What Is an XML Sitemap and Why Does Your Site Need One?',
        to: '/seo-guides/what-is-an-xml-sitemap',
      },
      {
        label: 'How to Submit an XML Sitemap to Google Search Console',
        to: '/blog/how-to-submit-a-sitemap-to-google',
      },
    ],
  },

  'schema-markup-generator': {
    toolId: 'schema-markup-generator',
    seoTitle: 'Schema Markup Generator & JSON-LD Validator | SEO Tools Base',
    seoDescription:
      'Generate and validate Schema.org JSON-LD structured data for Organization, Article, BlogPosting, BreadcrumbList, Product, LocalBusiness, and WebSite.',
    howItWorks:
      'Select a Schema.org type, fill in required and optional properties, and generate clean JSON-LD markup. The built-in validator checks JSON syntax and flags missing required or recommended Schema.org fields.',
    steps: [
      'Choose a Schema.org type such as Organization, Article, Product, or BreadcrumbList.',
      'Enter your accurate page or business details in the form fields.',
      'Inspect the live JSON-LD output and resolve any missing-property warnings.',
      'Copy the <script type="application/ld+json"> tag, download the .json file, or export a property CSV.',
    ],
    useCases: [
      'Adding Organization and WebSite schema to a homepage.',
      'Generating Article or BlogPosting JSON-LD for editorial content.',
      'Validating custom JSON-LD edits for syntax errors before deployment.',
    ],
    faqs: [
      {
        question: 'Does valid JSON-LD guarantee Google rich results?',
        answer:
          'No. JSON syntax validity and Schema.org compliance are prerequisites, but rich-result display depends on Google’s policies and crawl evaluation.',
      },
    ],
    relatedGuidePaths: [
      {
        label: 'What Is Schema Markup and Why Does It Matter for SEO?',
        to: '/seo-guides/what-is-schema-markup',
      },
      {
        label: 'How to Use JSON-LD Structured Data on Your Website',
        to: '/seo-guides/how-to-use-json-ld-structured-data',
      },
    ],
  },

  'open-graph-generator': {
    toolId: 'open-graph-generator',
    seoTitle: 'Open Graph & Social Meta Tags Generator Free | HTML OG Tags',
    seoDescription:
      'Free Open Graph generator and social media meta tags generator. Create escaped og:title, og:description, og:image, and X card HTML tags with live preview.',
    howItWorks:
      'This Open Graph and social meta tags generator builds properly escaped HTML <meta> tags for the Open Graph protocol (og:title, og:type, og:url, og:image, og:description) and X (Twitter) Cards, alongside a live social share preview.',
    steps: [
      'Enter your page title, description, canonical URL, and site name.',
      'Add your og:image URL along with recommended width and height (e.g., 1200×630).',
      'Select the Open Graph content type and X Card format.',
      'Copy the HTML tags, download an .html snippet, or export the tag table to CSV.',
    ],
    useCases: [
      'Creating consistent social link previews for blog posts and landing pages.',
      'Ensuring special characters and quotes in titles are properly HTML-escaped.',
      'Documenting social meta tag configurations in CSV format.',
    ],
    faqs: [
      {
        question: 'What is the recommended Open Graph image size?',
        answer:
          'A 1200×630 pixel image (1.91:1 aspect ratio) works reliably across most social networks and messaging apps.',
      },
    ],
    relatedGuidePaths: [
      {
        label: 'What Are Open Graph Meta Tags? Social Sharing Guide',
        to: '/blog/what-are-open-graph-meta-tags',
      },
      {
        label: 'How to Write SEO-Friendly Meta Titles',
        to: '/seo-guides/how-to-write-seo-friendly-meta-titles',
      },
    ],
  },

  'seo-audit-checker': {
    toolId: 'seo-audit-checker',
    seoTitle: 'Website SEO Analyzer & Free On-Page SEO Audit Checker | SEO Tools Base',
    seoDescription:
      'Run a free on-page SEO analysis on any live URL or pasted HTML. Inspect titles, meta descriptions, headings, canonicals, images, links, and JSON-LD schema.',
    howItWorks:
      'Our website SEO analyzer inspects HTML documents across five categories: Meta & Snippets, Content & Headings, Technical & Indexing, Links & Media, and Social & Schema. Use Paste HTML Mode for instant offline checks or Live URL Mode via our security-hardened Cloudflare Worker.',
    steps: [
      'Choose Paste HTML Mode for instant browser-side auditing or Live URL Mode to fetch a public webpage.',
      'Run the audit to calculate your overall score and category breakdown.',
      'Review Passed, Warning, and Error checks sorted with priority and actionable fixes.',
      'Export the full audit to CSV, download JSON, or print a clean report.',
    ],
    useCases: [
      'Running a quick pre-launch technical check on new landing pages.',
      'Detecting missing H1s, broken heading hierarchies, missing alt attributes, or accidental noindex tags.',
      'Sharing structured CSV audit findings with developers and editors.',
    ],
    faqs: [
      {
        question: 'Does this website SEO analyzer measure Core Web Vitals or backlinks?',
        answer:
          'No. It focuses on single-page HTML, metadata, HTTP status, and on-page technical signals.',
      },
    ],
    relatedGuidePaths: [
      {
        label: 'How to Conduct a Basic Website SEO Audit',
        to: '/blog/how-to-conduct-a-basic-website-seo-audit',
      },
      {
        label: 'How to Improve Website Technical SEO',
        to: '/seo-guides/how-to-improve-website-technical-seo',
      },
    ],
  },
};
