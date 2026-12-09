import React, { useMemo, useState } from 'react';
import { Copy, Download, Monitor, RotateCcw, Smartphone } from 'lucide-react';
import { ToolLayout } from '../../components/common/ToolLayout';
import { ToastBanner, useToast } from '../../components/common/Toast';
import { SeoHead } from '../../components/seo/SeoHead';
import { SITE_CONFIG } from '../../config/site';
import { SEO_TOOLS } from '../../data/tools';
import { TOOL_SEO_CONTENT } from '../../data/toolSeoContent';
import { analyzeSerpSnippet } from '../../tools/serpPreview';
import { exportToCsv } from '../../utils/csvExport';
import { copyToClipboard } from '../../utils/downloadFile';

const tool = SEO_TOOLS.find((t) => t.id === 'serp-preview-tool')!;

export const SerpPreviewToolPage: React.FC = () => {
  const [url, setUrl] = useState('https://seotoolsbase.com/seo-guides/how-to-write-meta-titles');
  const [title, setTitle] = useState('How to Write SEO-Friendly Meta Titles | SEO Tools Base');
  const [description, setDescription] = useState(
    'Learn how to write clear, descriptive meta titles with practical examples, pixel-width tips, and common pitfalls to avoid.'
  );
  const [view, setView] = useState<'desktop' | 'mobile'>('desktop');
  const { toast, showToast, clearToast } = useToast();

  const preview = useMemo(
    () => analyzeSerpSnippet({ url, title, description }),
    [url, title, description]
  );

  const handleCopyMeta = async () => {
    if (!preview.title && !preview.description) {
      showToast('Enter a title or description first.', 'error');
      return;
    }
    const ok = await copyToClipboard(preview.metaHtmlSnippet);
    showToast(ok ? 'HTML metadata copied.' : 'Copy failed.', ok ? 'success' : 'error');
  };

  const handleExportCsv = () => {
    if (!preview.title && !preview.description && !url.trim()) {
      showToast('No snippet data to export.', 'error');
      return;
    }
    const res = exportToCsv(
      'serp-snippet-preview.csv',
      [
        'URL',
        'Display Breadcrumb',
        'Title',
        'Title Chars',
        'Title Width (px)',
        'Description',
        'Description Chars',
        'Description Width (px)',
        'Warnings',
      ],
      [
        [
          url.trim(),
          preview.displayBreadcrumb,
          preview.title,
          preview.titleChars,
          preview.titlePixelWidth,
          preview.description,
          preview.descriptionChars,
          preview.descriptionPixelWidth,
          preview.warnings.join(' | '),
        ],
      ]
    );
    if (!res.ok) showToast(res.error || 'Export failed.', 'error');
    else showToast('SERP preview exported to CSV.');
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
          'This preview is a visual simulation of possible search result appearance. Search engines dynamically adjust snippets based on device, query intent, and page content.',
        ]}
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <label htmlFor="serp-url" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Website URL
              </label>
              <input
                id="serp-url"
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/page"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="serp-title" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Page Title ({preview.titleChars} chars • ~{preview.titlePixelWidth}px)
              </label>
              <input
                id="serp-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter page title..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="serp-desc" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Meta Description ({preview.descriptionChars} chars • ~{preview.descriptionPixelWidth}px)
              </label>
              <textarea
                id="serp-desc"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter meta description..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 p-3.5 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyMeta}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                <Copy className="h-4 w-4" /> Copy Metadata
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Download className="h-4 w-4" /> Export CSV
              </button>
              <button
                type="button"
                onClick={() => {
                  setUrl('');
                  setTitle('');
                  setDescription('');
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
            </div>
          </div>

          <div className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Simulated Search Snippet
              </h2>
              <div className="inline-flex rounded-lg border border-slate-200 p-1 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setView('desktop')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
                    view === 'desktop' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" /> Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setView('mobile')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
                    view === 'mobile' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" /> Mobile
                </button>
              </div>
            </div>

            <div
              className={`rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950 ${
                view === 'mobile' ? 'max-w-[360px]' : 'w-full'
              }`}
            >
              <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 font-bold text-blue-600 dark:bg-slate-800">
                  {preview.displayDomain.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <div className="truncate font-medium">{preview.displayDomain}</div>
                  <div className="truncate text-slate-500">{preview.displayBreadcrumb}</div>
                </div>
              </div>
              <div className="mt-2 break-words text-lg font-medium leading-snug text-[#1a0dab] dark:text-blue-400">
                {preview.title || 'Page Title Preview'}
              </div>
              <p className="mt-1 break-words text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {preview.description || 'Meta description preview will appear here.'}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Truncation &amp; Length Checks
              </h3>
              {preview.warnings.length === 0 ? (
                <p className="mt-2 text-sm text-emerald-700 dark:text-emerald-400">
                  Title and description fit comfortably within typical desktop and mobile snippet ranges.
                </p>
              ) : (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-700 dark:text-amber-300">
                  {preview.warnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </ToolLayout>
      <ToastBanner toast={toast} onClose={clearToast} />
    </>
  );
};
