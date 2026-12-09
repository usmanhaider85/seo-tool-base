export type AuditStatus = 'pass' | 'warning' | 'error';
export type AuditPriority = 'High' | 'Medium' | 'Low';
export type AuditCategory =
  | 'Meta & Snippets'
  | 'Content & Headings'
  | 'Technical & Indexing'
  | 'Links & Media'
  | 'Social & Schema';

export interface AuditCheckItem {
  id: string;
  category: AuditCategory;
  name: string;
  status: AuditStatus;
  priority: AuditPriority;
  observedValue: string;
  explanation: string;
  recommendation: string;
}

export interface CategoryScore {
  category: AuditCategory;
  score: number;
  passed: number;
  warnings: number;
  errors: number;
}

export interface SeoAuditReport {
  sourceLabel: string;
  mode: 'url' | 'html';
  httpStatus?: number;
  redirected?: boolean;
  finalUrl?: string;
  overallScore: number;
  passedCount: number;
  warningCount: number;
  errorCount: number;
  categoryScores: CategoryScore[];
  checks: AuditCheckItem[];
  summaryStats: {
    titleLength: number;
    descriptionLength: number;
    h1Count: number;
    totalHeadings: number;
    imageCount: number;
    imagesMissingAlt: number;
    internalLinks: number;
    externalLinks: number;
    jsonLdCount: number;
  };
}

export function auditHtmlDocument(
  html: string,
  options: {
    baseUrl?: string;
    mode?: 'url' | 'html';
    httpStatus?: number;
    redirected?: boolean;
    finalUrl?: string;
  } = {}
): SeoAuditReport {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const checks: AuditCheckItem[] = [];

  const baseUrlStr = options.finalUrl || options.baseUrl || '';
  let baseOrigin = '';
  try {
    if (baseUrlStr) baseOrigin = new URL(baseUrlStr).origin;
  } catch {
    baseOrigin = '';
  }

  // 1. HTML Doctype & lang
  const hasDoctype = /^\s*<!doctype\s+html/i.test(html);
  const htmlLang = doc.documentElement.getAttribute('lang')?.trim() || '';
  checks.push({
    id: 'html-structure',
    category: 'Technical & Indexing',
    name: 'HTML5 Doctype & Language Attribute',
    status: hasDoctype && htmlLang ? 'pass' : hasDoctype || htmlLang ? 'warning' : 'error',
    priority: 'Low',
    observedValue: `Doctype: ${hasDoctype ? 'Yes' : 'No'}, lang: ${htmlLang || 'Missing'}`,
    explanation: 'A valid HTML5 doctype and lang attribute help browsers and search engines parse language correctly.',
    recommendation: 'Start your document with <!DOCTYPE html> and add lang="en" (or your page language) to <html>.',
  });

  // 2. Page Title
  const titleText = doc.querySelector('title')?.textContent?.trim() || '';
  const titleLen = titleText.length;
  checks.push({
    id: 'meta-title',
    category: 'Meta & Snippets',
    name: 'Page Title Tag',
    status:
      titleLen === 0 ? 'error' : titleLen < 30 || titleLen > 65 ? 'warning' : 'pass',
    priority: 'High',
    observedValue: titleLen ? `"${titleText.slice(0, 70)}" (${titleLen} chars)` : 'Missing',
    explanation: 'The <title> element is a primary signal for search result headlines and browser tabs.',
    recommendation:
      titleLen === 0
        ? 'Add a unique, descriptive <title> tag between 50 and 60 characters.'
        : 'Keep titles concise (around 50–60 characters) and descriptive.',
  });

  // 3. Meta Description
  const metaDesc =
    doc.querySelector('meta[name="description" i]')?.getAttribute('content')?.trim() || '';
  const descLen = metaDesc.length;
  checks.push({
    id: 'meta-description',
    category: 'Meta & Snippets',
    name: 'Meta Description',
    status:
      descLen === 0 ? 'error' : descLen < 110 || descLen > 165 ? 'warning' : 'pass',
    priority: 'Medium',
    observedValue: descLen ? `${descLen} characters` : 'Missing',
    explanation: 'Meta descriptions summarize page content and frequently appear as the search snippet.',
    recommendation: 'Write a clear 140–160 character meta description summarizing the page.',
  });

  // 4. H1 Heading
  const h1Elements = Array.from(doc.querySelectorAll('h1'));
  const h1Count = h1Elements.length;
  checks.push({
    id: 'h1-heading',
    category: 'Content & Headings',
    name: 'Primary H1 Heading',
    status: h1Count === 1 ? 'pass' : h1Count === 0 ? 'error' : 'warning',
    priority: 'High',
    observedValue:
      h1Count === 0
        ? 'No H1 found'
        : `${h1Count} H1 tag(s): "${h1Elements[0].textContent?.trim().slice(0, 60) || ''}"`,
    explanation: 'A single clear H1 communicates the main topic of the page to users and crawlers.',
    recommendation: 'Include one descriptive <h1> heading per page.',
  });

  // 5. Heading Structure
  const allHeadings = Array.from(doc.querySelectorAll('h1, h2, h3, h4, h5, h6'));
  let skippedHeading = false;
  let prevLevel = 0;
  for (const h of allHeadings) {
    const level = Number(h.tagName.slice(1));
    if (prevLevel > 0 && level > prevLevel + 1) {
      skippedHeading = true;
      break;
    }
    prevLevel = level;
  }
  checks.push({
    id: 'heading-hierarchy',
    category: 'Content & Headings',
    name: 'Heading Hierarchy',
    status: allHeadings.length === 0 ? 'warning' : skippedHeading ? 'warning' : 'pass',
    priority: 'Low',
    observedValue: `${allHeadings.length} headings total${skippedHeading ? ' (skipped level detected)' : ''}`,
    explanation: 'Sequential headings (H1 → H2 → H3) improve accessibility and content structure.',
    recommendation: 'Avoid skipping heading levels (such as jumping from H1 directly to H4).',
  });

  // 6. Canonical Tag
  const canonical = doc.querySelector('link[rel="canonical" i]')?.getAttribute('href')?.trim() || '';
  checks.push({
    id: 'canonical-tag',
    category: 'Technical & Indexing',
    name: 'Canonical URL Tag',
    status: canonical ? 'pass' : 'warning',
    priority: 'Medium',
    observedValue: canonical || 'Missing',
    explanation: 'A canonical link helps prevent duplicate-URL indexing issues.',
    recommendation: 'Add <link rel="canonical" href="https://..." /> pointing to the preferred URL.',
  });

  // 7. Robots Meta
  const robotsMeta =
    doc.querySelector('meta[name="robots" i]')?.getAttribute('content')?.trim() || '';
  const hasNoindex = /noindex/i.test(robotsMeta);
  checks.push({
    id: 'robots-meta',
    category: 'Technical & Indexing',
    name: 'Robots Meta Directives',
    status: hasNoindex ? 'warning' : 'pass',
    priority: 'High',
    observedValue: robotsMeta || 'Not specified (index, follow by default)',
    explanation: 'A noindex directive prevents search engines from indexing the page.',
    recommendation: hasNoindex
      ? 'Verify whether noindex is intentional; remove it if this page should appear in search.'
      : 'No blocking robots meta directives detected.',
  });

  // 8. Viewport Meta
  const viewport =
    doc.querySelector('meta[name="viewport" i]')?.getAttribute('content')?.trim() || '';
  checks.push({
    id: 'viewport-meta',
    category: 'Technical & Indexing',
    name: 'Mobile Viewport Meta',
    status: viewport.includes('width=device-width') ? 'pass' : viewport ? 'warning' : 'error',
    priority: 'High',
    observedValue: viewport || 'Missing',
    explanation: 'The viewport meta tag is essential for responsive mobile rendering.',
    recommendation: 'Include <meta name="viewport" content="width=device-width, initial-scale=1.0" />.',
  });

  // 9. Image Alt Attributes
  const images = Array.from(doc.querySelectorAll('img'));
  const imagesMissingAlt = images.filter((img) => {
    const alt = img.getAttribute('alt');
    return alt === null || alt.trim() === '';
  }).length;
  checks.push({
    id: 'image-alt',
    category: 'Links & Media',
    name: 'Image Alt Attributes',
    status:
      images.length === 0 ? 'pass' : imagesMissingAlt === 0 ? 'pass' : 'warning',
    priority: 'Medium',
    observedValue: `${images.length} image(s), ${imagesMissingAlt} missing alt text`,
    explanation: 'Descriptive alt attributes improve accessibility and image search context.',
    recommendation: 'Add descriptive alt attributes to meaningful images (and alt="" for purely decorative ones).',
  });

  // 10. Internal & External Links
  const anchors = Array.from(doc.querySelectorAll('a[href]'));
  let internalLinks = 0;
  let externalLinks = 0;
  for (const a of anchors) {
    const href = a.getAttribute('href')?.trim() || '';
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      continue;
    }
    if (href.startsWith('/')) {
      internalLinks++;
    } else if (href.startsWith('http://') || href.startsWith('https://')) {
      if (baseOrigin && href.startsWith(baseOrigin)) {
        internalLinks++;
      } else {
        externalLinks++;
      }
    } else {
      internalLinks++;
    }
  }
  checks.push({
    id: 'links-check',
    category: 'Links & Media',
    name: 'Internal & External Links',
    status: internalLinks + externalLinks > 0 ? 'pass' : 'warning',
    priority: 'Low',
    observedValue: `${internalLinks} internal, ${externalLinks} external`,
    explanation: 'Internal links help users and crawlers discover related pages.',
    recommendation: 'Ensure key pages include relevant internal links with descriptive anchor text.',
  });

  // 11. Open Graph Tags
  const ogTitle = doc.querySelector('meta[property="og:title"]')?.getAttribute('content')?.trim();
  const ogDesc = doc.querySelector('meta[property="og:description"]')?.getAttribute('content')?.trim();
  const ogImage = doc.querySelector('meta[property="og:image"]')?.getAttribute('content')?.trim();
  const ogFound = [ogTitle, ogDesc, ogImage].filter(Boolean).length;
  checks.push({
    id: 'open-graph',
    category: 'Social & Schema',
    name: 'Open Graph Social Tags',
    status: ogFound === 3 ? 'pass' : ogFound > 0 ? 'warning' : 'warning',
    priority: 'Low',
    observedValue: `${ogFound}/3 core OG tags present (title, description, image)`,
    explanation: 'Open Graph tags control how links render when shared on social platforms.',
    recommendation: 'Include og:title, og:description, og:url, and og:image metadata.',
  });

  // 12. Structured Data (JSON-LD)
  const jsonLdScripts = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'));
  let validJsonLd = 0;
  let invalidJsonLd = 0;
  for (const script of jsonLdScripts) {
    try {
      JSON.parse(script.textContent || '');
      validJsonLd++;
    } catch {
      invalidJsonLd++;
    }
  }
  checks.push({
    id: 'structured-data',
    category: 'Social & Schema',
    name: 'JSON-LD Structured Data',
    status:
      invalidJsonLd > 0 ? 'error' : validJsonLd > 0 ? 'pass' : 'warning',
    priority: 'Medium',
    observedValue:
      jsonLdScripts.length === 0
        ? 'None detected'
        : `${validJsonLd} valid, ${invalidJsonLd} invalid JSON-LD block(s)`,
    explanation: 'Valid JSON-LD structured data helps search engines understand page entities.',
    recommendation: 'Add valid Schema.org JSON-LD markup relevant to the page content.',
  });

  // 13. HTTP status if URL mode
  if (options.httpStatus !== undefined) {
    checks.push({
      id: 'http-status',
      category: 'Technical & Indexing',
      name: 'HTTP Response Status',
      status: options.httpStatus >= 200 && options.httpStatus < 300 ? 'pass' : 'error',
      priority: 'High',
      observedValue: `HTTP ${options.httpStatus}${options.redirected ? ` (redirected to ${options.finalUrl})` : ''}`,
      explanation: 'Indexable pages should return an HTTP 200 OK status without unnecessary redirect chains.',
      recommendation: 'Ensure the canonical URL returns HTTP 200 directly.',
    });
  }

  // Compute Category Scores
  const categories: AuditCategory[] = [
    'Meta & Snippets',
    'Content & Headings',
    'Technical & Indexing',
    'Links & Media',
    'Social & Schema',
  ];

  const categoryScores: CategoryScore[] = categories.map((cat) => {
    const items = checks.filter((c) => c.category === cat);
    const passed = items.filter((c) => c.status === 'pass').length;
    const warnings = items.filter((c) => c.status === 'warning').length;
    const errors = items.filter((c) => c.status === 'error').length;
    const raw = items.reduce(
      (acc, item) => acc + (item.status === 'pass' ? 100 : item.status === 'warning' ? 60 : 0),
      0
    );
    return {
      category: cat,
      score: items.length > 0 ? Math.round(raw / items.length) : 100,
      passed,
      warnings,
      errors,
    };
  });

  const passedCount = checks.filter((c) => c.status === 'pass').length;
  const warningCount = checks.filter((c) => c.status === 'warning').length;
  const errorCount = checks.filter((c) => c.status === 'error').length;
  const totalRaw = checks.reduce(
    (acc, item) => acc + (item.status === 'pass' ? 100 : item.status === 'warning' ? 60 : 0),
    0
  );
  const overallScore = checks.length > 0 ? Math.round(totalRaw / checks.length) : 0;

  return {
    sourceLabel: options.finalUrl || options.baseUrl || 'Pasted HTML Document',
    mode: options.mode || 'html',
    httpStatus: options.httpStatus,
    redirected: options.redirected,
    finalUrl: options.finalUrl,
    overallScore,
    passedCount,
    warningCount,
    errorCount,
    categoryScores,
    checks,
    summaryStats: {
      titleLength: titleLen,
      descriptionLength: descLen,
      h1Count,
      totalHeadings: allHeadings.length,
      imageCount: images.length,
      imagesMissingAlt,
      internalLinks,
      externalLinks,
      jsonLdCount: validJsonLd,
    },
  };
}
