import { isValidHttpUrl } from '../utils/seoHelpers';

export type ChangeFreq =
  | ''
  | 'always'
  | 'hourly'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'never';

export interface SitemapUrlEntry {
  loc: string;
  lastmod?: string;
  changefreq?: ChangeFreq;
  priority?: string;
}

export const MAX_SITEMAP_URLS = 50000;
export const MAX_SITEMAP_BYTES = 52428800; // 50 MB uncompressed

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export interface SitemapBuildResult {
  xml: string;
  validEntries: SitemapUrlEntry[];
  invalidUrls: string[];
  duplicateUrls: string[];
  byteSize: number;
  exceedsUrlLimit: boolean;
  exceedsByteLimit: boolean;
}

export function buildXmlSitemap(entries: SitemapUrlEntry[]): SitemapBuildResult {
  const seen = new Set<string>();
  const validEntries: SitemapUrlEntry[] = [];
  const invalidUrls: string[] = [];
  const duplicateUrls: string[] = [];

  for (const entry of entries) {
    const loc = entry.loc.trim();
    if (!loc) continue;
    if (!isValidHttpUrl(loc)) {
      invalidUrls.push(loc);
      continue;
    }
    if (seen.has(loc)) {
      duplicateUrls.push(loc);
      continue;
    }
    seen.add(loc);
    validEntries.push({
      loc,
      lastmod: entry.lastmod?.trim() || undefined,
      changefreq: entry.changefreq || undefined,
      priority: entry.priority?.trim() || undefined,
    });
  }

  const urlBlocks = validEntries.map((entry) => {
    const parts = [`  <url>`, `    <loc>${escapeXml(entry.loc)}</loc>`];
    if (entry.lastmod) parts.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
    if (entry.changefreq) parts.push(`    <changefreq>${escapeXml(entry.changefreq)}</changefreq>`);
    if (entry.priority) parts.push(`    <priority>${escapeXml(entry.priority)}</priority>`);
    parts.push(`  </url>`);
    return parts.join('\n');
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlBlocks,
    '</urlset>',
  ].join('\n');

  const byteSize = new TextEncoder().encode(xml).length;

  return {
    xml,
    validEntries,
    invalidUrls,
    duplicateUrls,
    byteSize,
    exceedsUrlLimit: validEntries.length > MAX_SITEMAP_URLS,
    exceedsByteLimit: byteSize > MAX_SITEMAP_BYTES,
  };
}
