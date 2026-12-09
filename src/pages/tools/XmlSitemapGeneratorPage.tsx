import React, { useMemo, useState } from 'react';
import { Copy, Download, Plus, Trash2 } from 'lucide-react';
import { ToolLayout } from '../../components/common/ToolLayout';
import { ToastBanner, useToast } from '../../components/common/Toast';
import { SeoHead } from '../../components/seo/SeoHead';
import { SITE_CONFIG } from '../../config/site';
import { SEO_TOOLS } from '../../data/tools';
import { TOOL_SEO_CONTENT } from '../../data/toolSeoContent';
import {
  buildXmlSitemap,
  type ChangeFreq,
  MAX_SITEMAP_BYTES,
  MAX_SITEMAP_URLS,
  type SitemapUrlEntry,
} from '../../tools/xmlSitemap';
import { exportToCsv } from '../../utils/csvExport';
import { copyToClipboard, downloadTextFile } from '../../utils/downloadFile';

const tool = SEO_TOOLS.find((t) => t.id === 'xml-sitemap-generator')!;

export const XmlSitemapGeneratorPage: React.FC = () => {
  const [entries, setEntries] = useState<SitemapUrlEntry[]>([
    { loc: 'https://example.com/', lastmod: '2026-12-01', changefreq: 'weekly', priority: '1.0' },
    { loc: 'https://example.com/about', lastmod: '2026-12-01', changefreq: 'monthly', priority: '0.7' },
  ]);
  const [singleUrl, setSingleUrl] = useState('');
  const [bulkUrls, setBulkUrls] = useState('');
  const [defaultChangeFreq, setDefaultChangeFreq] = useState<ChangeFreq>('weekly');
  const [defaultPriority, setDefaultPriority] = useState('0.8');
  const [defaultLastMod, setDefaultLastMod] = useState('');
  const { toast, showToast, clearToast } = useToast();

  const result = useMemo(() => buildXmlSitemap(entries), [entries]);

  const handleAddSingle = () => {
    const trimmed = singleUrl.trim();
    if (!trimmed) return;
    setEntries((prev) => [
      ...prev,
      {
        loc: trimmed,
        lastmod: defaultLastMod || undefined,
        changefreq: defaultChangeFreq || undefined,
        priority: defaultPriority || undefined,
      },
    ]);
    setSingleUrl('');
  };

  const handleAddBulk = () => {
    const lines = bulkUrls
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;
    setEntries((prev) => [
      ...prev,
      ...lines.map((loc) => ({
        loc,
        lastmod: defaultLastMod || undefined,
        changefreq: defaultChangeFreq || undefined,
        priority: defaultPriority || undefined,
      })),
    ]);
    setBulkUrls('');
    showToast(`Added ${lines.length} URL(s) to sitemap list.`);
  };

  const handleCopyXml = async () => {
    if (result.validEntries.length === 0) {
      showToast('Add at least one valid URL first.', 'error');
      return;
    }
    const ok = await copyToClipboard(result.xml);
    showToast(ok ? 'XML sitemap copied.' : 'Copy failed.', ok ? 'success' : 'error');
  };

  const handleDownloadXml = () => {
    if (result.validEntries.length === 0) {
      showToast('Add at least one valid URL first.', 'error');
      return;
    }
    downloadTextFile('sitemap.xml', result.xml, 'application/xml;charset=utf-8');
    showToast('Downloaded sitemap.xml.');
  };

  const handleExportCsv = () => {
    if (result.validEntries.length === 0) {
      showToast('No valid sitemap URLs to export.', 'error');
      return;
    }
    const res = exportToCsv(
      'xml-sitemap-urls.csv',
      ['URL', 'Last Modified', 'Change Frequency', 'Priority'],
      result.validEntries.map((e) => [
        e.loc,
        e.lastmod || '',
        e.changefreq || '',
        e.priority || '',
      ])
    );
    if (!res.ok) showToast(res.error || 'Export failed.', 'error');
    else showToast('Sitemap URLs exported to CSV.');
  };

  return (
    <>
      <SeoHead
        title={TOOL_SEO_CONTENT[tool.id].seoTitle}
        description={TOOL_SEO_CONTENT[tool.id].seoDescription}
        canonicalPath={tool.route}
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: tool.name,
            applicationCategory: 'SEOApplication',
            operatingSystem: 'Web',
            url: `${SITE_CONFIG.domain}${tool.route}`,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
              { '@type': 'ListItem', position: 2, name: 'All Tools', item: `${SITE_CONFIG.domain}/tools` },
              { '@type': 'ListItem', position: 3, name: tool.name, item: `${SITE_CONFIG.domain}${tool.route}` },
            ],
          },
        ]}
      />

      <ToolLayout
        tool={tool}
        notes={[
          `Per the sitemaps.org protocol, a single XML sitemap must not exceed ${MAX_SITEMAP_URLS.toLocaleString()} URLs or 50 MB (${MAX_SITEMAP_BYTES.toLocaleString()} bytes) uncompressed.`,
          'This tool builds sitemaps from the URLs you provide; it does not automatically crawl external websites.',
        ]}
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-6">
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Default Lastmod
                </label>
                <input
                  type="date"
                  value={defaultLastMod}
                  onChange={(e) => setDefaultLastMod(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Changefreq
                </label>
                <select
                  value={defaultChangeFreq}
                  onChange={(e) => setDefaultChangeFreq(e.target.value as ChangeFreq)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  <option value="">None</option>
                  <option value="daily">daily</option>
                  <option value="weekly">weekly</option>
                  <option value="monthly">monthly</option>
                  <option value="yearly">yearly</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Priority
                </label>
                <select
                  value={defaultPriority}
                  onChange={(e) => setDefaultPriority(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  <option value="">None</option>
                  <option value="1.0">1.0</option>
                  <option value="0.8">0.8</option>
                  <option value="0.6">0.6</option>
                  <option value="0.5">0.5</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="sm-single" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Add Individual URL
              </label>
              <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
                <input
                  id="sm-single"
                  type="url"
                  value={singleUrl}
                  onChange={(e) => setSingleUrl(e.target.value)}
                  placeholder="https://example.com/blog/seo-guide"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleAddSingle}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4" /> Add
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="sm-bulk" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Bulk Add URLs (one per line)
              </label>
              <textarea
                id="sm-bulk"
                rows={4}
                value={bulkUrls}
                onChange={(e) => setBulkUrls(e.target.value)}
                placeholder={'https://example.com/page-1\nhttps://example.com/page-2'}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={handleAddBulk}
                  className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
                >
                  Add Bulk URLs
                </button>
                <button
                  type="button"
                  onClick={() => setEntries([])}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-slate-700"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Clear All
                </button>
              </div>
            </div>

            {(result.invalidUrls.length > 0 || result.duplicateUrls.length > 0) && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
                {result.invalidUrls.length > 0 && (
                  <p>Skipped {result.invalidUrls.length} invalid URL(s) (must start with http:// or https://).</p>
                )}
                {result.duplicateUrls.length > 0 && (
                  <p>Removed {result.duplicateUrls.length} duplicate URL(s).</p>
                )}
              </div>
            )}
          </div>

          {/* XML Preview */}
          <div className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                Valid URLs: <strong>{result.validEntries.length}</strong> / {MAX_SITEMAP_URLS.toLocaleString()}
              </span>
              <span>
                Size: <strong>{(result.byteSize / 1024).toFixed(2)} KB</strong> / 50 MB
              </span>
            </div>

            {(result.exceedsUrlLimit || result.exceedsByteLimit) && (
              <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs font-medium text-rose-800 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-200">
                Sitemap exceeds standard protocol limits. Split URLs into multiple sitemaps and reference them with a Sitemap Index file.
              </div>
            )}

            <pre className="max-h-80 max-w-full overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-sky-300 dark:border-slate-800">
              {result.xml}
            </pre>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopyXml}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                <Copy className="h-3.5 w-3.5" /> Copy XML
              </button>
              <button
                type="button"
                onClick={handleDownloadXml}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                <Download className="h-3.5 w-3.5" /> Download sitemap.xml
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
              >
                <Download className="h-3.5 w-3.5" /> Export CSV
              </button>
            </div>
          </div>
        </div>
      </ToolLayout>
      <ToastBanner toast={toast} onClose={clearToast} />
    </>
  );
};
