import { describe, expect, it } from 'vitest';
import { analyzeKeywordDensity } from '../tools/keywordDensity';
import { analyzeMetaDescription } from '../tools/metaDescription';
import { analyzeMetaTitle } from '../tools/metaTitle';
import { generateOpenGraphTags } from '../tools/openGraph';
import {
  generateRobotsTxt,
  testUrlAgainstRobots,
  validateRobotsTxt,
} from '../tools/robotsTxt';
import { buildSchemaObject, validateSchemaJson } from '../tools/schemaMarkup';
import { auditHtmlDocument } from '../tools/seoAudit';
import { analyzeSerpSnippet } from '../tools/serpPreview';
import { analyzeContent } from '../tools/wordCounter';
import { buildXmlSitemap } from '../tools/xmlSitemap';

describe('SEO Tools Engines', () => {
  it('Meta Title Checker detects empty, optimal, and keyword presence', () => {
    const empty = analyzeMetaTitle('');
    expect(empty.status).toBe('empty');
    expect(empty.warnings.length).toBeGreaterThan(0);

    const optimal = analyzeMetaTitle('Best Technical SEO Audit Checklist for 2026', 'SEO Audit');
    expect(optimal.status).toBe('optimal');
    expect(optimal.keywordPresent).toBe(true);
    expect(optimal.pixelWidth).toBeGreaterThan(200);
  });

  it('Meta Description Checker detects duplicates and generates escaped HTML', () => {
    const res = analyzeMetaDescription(
      'Check tools, tools, tools for SEO "optimization" & growth.',
      'SEO'
    );
    expect(res.keywordPresent).toBe(true);
    expect(res.duplicateWords.some((d) => d.word === 'tools' && d.count === 3)).toBe(true);
    expect(res.htmlMetaTag).toContain('&quot;optimization&quot; &amp;');
  });

  it('Keyword Density Checker computes exact formula and n-grams', () => {
    const res = analyzeKeywordDensity('SEO tools help SEO teams. Great SEO tools!', {
      targetKeyword: 'SEO tools',
      excludeStopWords: true,
    });
    expect(res.totalWords).toBe(8);
    expect(res.targetCount).toBe(2);
    expect(res.targetDensity).toBe(25);
    expect(res.twoWord[0].phrase).toBe('seo tools');
  });

  it('SEO Word Counter parses text and HTML headings accurately', () => {
    const res = analyzeContent('<h1>Main Title</h1><p>One two three four. Five six?</p>');
    expect(res.wordCount).toBe(8);
    expect(res.sentenceCount).toBe(2);
    expect(res.headings).toEqual([{ level: 1, text: 'Main Title' }]);
  });

  it('SERP Preview Tool formats display breadcrumb and warns on long titles', () => {
    const res = analyzeSerpSnippet({
      url: 'https://seotoolsbase.com/guides/meta-titles',
      title: 'A'.repeat(75),
      description: 'Short description.',
    });
    expect(res.displayBreadcrumb).toBe('https://seotoolsbase.com › guides › meta-titles');
    expect(res.titleTruncatedDesktop).toBe(true);
  });

  it('Robots.txt Generator validates and evaluates longest-match Allow/Disallow', () => {
    const config = {
      domain: 'https://example.com',
      groups: [
        {
          id: '1',
          userAgent: '*',
          allow: ['/admin/public/'],
          disallow: ['/admin/'],
          crawlDelay: '5',
        },
      ],
      sitemaps: ['https://example.com/sitemap.xml'],
    };
    const txt = generateRobotsTxt(config);
    expect(txt).toContain('User-agent: *');
    expect(txt).toContain('Sitemap: https://example.com/sitemap.xml');

    const validation = validateRobotsTxt(config);
    expect(validation.valid).toBe(true);
    expect(validation.warnings.some((w) => w.includes('Crawl-delay'))).toBe(true);

    const blocked = testUrlAgainstRobots(config, '/admin/users', 'Googlebot');
    expect(blocked.allowed).toBe(false);

    const allowedOverride = testUrlAgainstRobots(config, '/admin/public/help', 'Googlebot');
    expect(allowedOverride.allowed).toBe(true);
  });

  it('XML Sitemap Generator deduplicates, validates, and escapes XML', () => {
    const res = buildXmlSitemap([
      { loc: 'https://example.com/?a=1&b=2' },
      { loc: 'https://example.com/?a=1&b=2' },
      { loc: 'ftp://invalid.com/file' },
    ]);
    expect(res.validEntries.length).toBe(1);
    expect(res.duplicateUrls.length).toBe(1);
    expect(res.invalidUrls.length).toBe(1);
    expect(res.xml).toContain('https://example.com/?a=1&amp;b=2');
  });

  it('Schema Markup Generator & Validator builds and checks JSON-LD', () => {
    const obj = buildSchemaObject('Organization', {
      name: 'SEO Tools Base',
      url: 'https://seotoolsbase.com',
    });
    const json = JSON.stringify(obj);
    const val = validateSchemaJson(json, 'Organization');
    expect(val.jsonValid).toBe(true);
    expect(val.missingRequired).toEqual([]);

    const bad = validateSchemaJson('{ bad json', 'Organization');
    expect(bad.jsonValid).toBe(false);
  });

  it('Open Graph Generator escapes HTML attributes', () => {
    const res = generateOpenGraphTags({
      title: 'Title "Quoted"',
      description: 'Desc & more',
      url: 'https://seotoolsbase.com/',
      imageUrl: 'https://seotoolsbase.com/og.png',
      type: 'website',
      siteName: 'SEO Tools Base',
      locale: 'en_US',
      twitterCard: 'summary_large_image',
    });
    expect(res.htmlOutput).toContain('Title &quot;Quoted&quot;');
    expect(res.htmlOutput).toContain('Desc &amp; more');
    expect(res.warnings.length).toBe(0);
  });

  it('Website SEO Audit Checker evaluates HTML structure and scores', () => {
    const html = `<!DOCTYPE html><html lang="en"><head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Valid Page Title That Is Optimal Length</title>
      <meta name="description" content="This is a sufficiently long and helpful meta description for testing our on-page SEO audit engine accurately across all checks." />
      <link rel="canonical" href="https://example.com/" />
    </head><body><h1>Main Heading</h1><img src="/a.png" alt="Diagram" /><a href="/about">About</a></body></html>`;

    const report = auditHtmlDocument(html, { mode: 'html' });
    expect(report.overallScore).toBeGreaterThan(75);
    expect(report.summaryStats.h1Count).toBe(1);
    expect(report.summaryStats.imagesMissingAlt).toBe(0);
  });
});
