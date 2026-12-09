import React, { useMemo, useState } from 'react';
import { Copy, Download, RotateCcw } from 'lucide-react';
import { ToolLayout } from '../../components/common/ToolLayout';
import { ToastBanner, useToast } from '../../components/common/Toast';
import { SeoHead } from '../../components/seo/SeoHead';
import { SITE_CONFIG } from '../../config/site';
import { SEO_TOOLS } from '../../data/tools';
import { TOOL_SEO_CONTENT } from '../../data/toolSeoContent';
import { generateOpenGraphTags, type OpenGraphInput } from '../../tools/openGraph';
import { exportToCsv } from '../../utils/csvExport';
import { copyToClipboard, downloadTextFile } from '../../utils/downloadFile';

const tool = SEO_TOOLS.find((t) => t.id === 'open-graph-generator')!;

const INITIAL_INPUT: OpenGraphInput = {
  title: 'SEO Tools Base — Free Technical & On-Page SEO Utilities',
  description: 'Analyze meta titles, keyword density, XML sitemaps, schema markup, and technical SEO factors directly in your browser.',
  url: 'https://seotoolsbase.com/',
  imageUrl: 'https://seotoolsbase.com/og-preview.png',
  imageWidth: '1200',
  imageHeight: '630',
  type: 'website',
  siteName: 'SEO Tools Base',
  locale: 'en_US',
  twitterCard: 'summary_large_image',
  twitterSite: '',
};

export const OpenGraphGeneratorPage: React.FC = () => {
  const [form, setForm] = useState<OpenGraphInput>(INITIAL_INPUT);
  const { toast, showToast, clearToast } = useToast();

  const result = useMemo(() => generateOpenGraphTags(form), [form]);

  const update = <K extends keyof OpenGraphInput>(key: K, value: OpenGraphInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleCopyHtml = async () => {
    if (!result.htmlOutput) {
      showToast('No tags generated to copy.', 'error');
      return;
    }
    const ok = await copyToClipboard(result.htmlOutput);
    showToast(ok ? 'Open Graph HTML copied.' : 'Copy failed.', ok ? 'success' : 'error');
  };

  const handleDownloadHtml = () => {
    if (!result.htmlOutput) {
      showToast('No tags generated to download.', 'error');
      return;
    }
    downloadTextFile('open-graph-meta-tags.html', result.htmlOutput, 'text/html;charset=utf-8');
    showToast('Downloaded open-graph-meta-tags.html.');
  };

  const handleExportCsv = () => {
    if (result.tags.length === 0) {
      showToast('No tags available to export.', 'error');
      return;
    }
    const res = exportToCsv(
      'open-graph-tags.csv',
      ['Protocol', 'Tag Attribute', 'Content Value', 'Generated HTML'],
      result.tags.map((t) => [t.protocol, t.attribute, t.content, t.html])
    );
    if (!res.ok) showToast(res.error || 'Export failed.', 'error');
    else showToast('Open Graph tags exported to CSV.');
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
          'All attribute values are HTML-escaped to prevent broken markup or attribute injection.',
          'Recommended Open Graph image dimensions are 1200×630 pixels for crisp previews on most social networks.',
        ]}
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Page Title (og:title)
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => update('title', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Page Description (og:description)
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => update('description', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Website URL (og:url)
                </label>
                <input
                  type="url"
                  value={form.url}
                  onChange={(e) => update('url', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Site Name (og:site_name)
                </label>
                <input
                  type="text"
                  value={form.siteName}
                  onChange={(e) => update('siteName', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Image URL (og:image)
                </label>
                <input
                  type="url"
                  value={form.imageUrl}
                  onChange={(e) => update('imageUrl', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Image Width (px)
                </label>
                <input
                  type="text"
                  value={form.imageWidth || ''}
                  onChange={(e) => update('imageWidth', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Image Height (px)
                </label>
                <input
                  type="text"
                  value={form.imageHeight || ''}
                  onChange={(e) => update('imageHeight', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Content Type (og:type)
                </label>
                <select
                  value={form.type}
                  onChange={(e) => update('type', e.target.value as OpenGraphInput['type'])}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  <option value="website">website</option>
                  <option value="article">article</option>
                  <option value="product">product</option>
                  <option value="profile">profile</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Locale (og:locale)
                </label>
                <input
                  type="text"
                  value={form.locale}
                  onChange={(e) => update('locale', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  X Card Type
                </label>
                <select
                  value={form.twitterCard}
                  onChange={(e) =>
                    update('twitterCard', e.target.value as OpenGraphInput['twitterCard'])
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  <option value="summary_large_image">summary_large_image</option>
                  <option value="summary">summary</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  X @handle (optional)
                </label>
                <input
                  type="text"
                  value={form.twitterSite || ''}
                  onChange={(e) => update('twitterSite', e.target.value)}
                  placeholder="@seotoolsbase"
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setForm({
                  title: '',
                  description: '',
                  url: '',
                  imageUrl: '',
                  imageWidth: '',
                  imageHeight: '',
                  type: 'website',
                  siteName: '',
                  locale: 'en_US',
                  twitterCard: 'summary_large_image',
                  twitterSite: '',
                })
              }
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>

          {/* Preview + Generated HTML */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Social Share Preview
              </h2>
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-950">
                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-slate-200 to-slate-100 text-xs text-slate-500 dark:from-slate-800 dark:to-slate-900 dark:text-slate-400">
                  {form.imageUrl ? (
                    <span className="truncate px-4 font-mono">Image: {form.imageUrl}</span>
                  ) : (
                    <span>No og:image URL set</span>
                  )}
                </div>
                <div className="p-4">
                  <div className="text-xs uppercase text-slate-500">
                    {form.siteName || 'example.com'}
                  </div>
                  <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {form.title || 'Page Title'}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                    {form.description || 'Page description preview.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Generated HTML Meta Tags
              </h2>
              {result.warnings.length > 0 && (
                <ul className="mt-2 list-disc pl-5 text-xs text-amber-700 dark:text-amber-300">
                  {result.warnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              )}
              <pre className="mt-3 max-h-60 max-w-full overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-sky-300 dark:border-slate-800">
                {result.htmlOutput || '<!-- Enter fields to generate tags -->'}
              </pre>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyHtml}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy HTML
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <Download className="h-3.5 w-3.5" /> Download HTML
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
        </div>
      </ToolLayout>
      <ToastBanner toast={toast} onClose={clearToast} />
    </>
  );
};
