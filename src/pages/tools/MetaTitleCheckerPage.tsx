import React, { useMemo, useState } from 'react';
import { Copy, Download, RotateCcw, Sparkles } from 'lucide-react';
import { ToolLayout } from '../../components/common/ToolLayout';
import { ToastBanner, useToast } from '../../components/common/Toast';
import { SeoHead } from '../../components/seo/SeoHead';
import { SITE_CONFIG } from '../../config/site';
import { SEO_TOOLS } from '../../data/tools';
import { TOOL_SEO_CONTENT } from '../../data/toolSeoContent';
import { analyzeMetaTitle } from '../../tools/metaTitle';
import { exportToCsv } from '../../utils/csvExport';
import { copyToClipboard } from '../../utils/downloadFile';

const tool = SEO_TOOLS.find((t) => t.id === 'meta-title-checker')!;

export const MetaTitleCheckerPage: React.FC = () => {
  const [title, setTitle] = useState('Free SEO Tools to Analyze and Improve Your Website');
  const [targetKeyword, setTargetKeyword] = useState('SEO tools');
  const [brandName, setBrandName] = useState('SEO Tools Base');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const { toast, showToast, clearToast } = useToast();

  const analysis = useMemo(
    () => analyzeMetaTitle(title, targetKeyword, brandName),
    [title, targetKeyword, brandName]
  );

  const handleCopy = async () => {
    if (!analysis.originalTitle) {
      showToast('Enter a title before copying.', 'error');
      return;
    }
    const ok = await copyToClipboard(analysis.originalTitle);
    showToast(ok ? 'Title copied to clipboard.' : 'Could not copy to clipboard.', ok ? 'success' : 'error');
  };

  const handleExportCsv = () => {
    if (!analysis.originalTitle && !targetKeyword.trim()) {
      showToast('Enter a title or keyword before exporting.', 'error');
      return;
    }
    const res = exportToCsv(
      'meta-title-analysis.csv',
      [
        'Original Title',
        'Character Count',
        'Estimated Pixel Width (px)',
        'Status',
        'Target Keyword',
        'Keyword Present',
        'Warnings',
        'Recommendations',
      ],
      [
        [
          analysis.originalTitle,
          analysis.charCount,
          analysis.pixelWidth,
          analysis.status,
          targetKeyword.trim(),
          analysis.keywordPresent ? 'Yes' : 'No',
          analysis.warnings.join(' | '),
          analysis.recommendations.join(' | '),
        ],
      ]
    );
    if (!res.ok) showToast(res.error || 'Export failed.', 'error');
    else showToast('Meta title analysis exported to CSV.');
  };

  const handleReset = () => {
    setTitle('');
    setTargetKeyword('');
    setBrandName('');
  };

  const statusBadge = {
    empty: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
    short: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    optimal: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    long: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  }[analysis.status];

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
          'Google does not enforce a fixed character limit; display truncation depends on rendered pixel width (typically ~580–600px on desktop) and query context.',
          'Search engines may rewrite displayed titles based on on-page headings, anchor text, or user queries. This tool provides an estimate, not a ranking or display guarantee.',
        ]}
      >
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Inputs */}
          <div className="min-w-0 space-y-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <label htmlFor="meta-title-input" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Page Title
              </label>
              <input
                id="meta-title-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your page title..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                <span>
                  Characters: <strong>{analysis.charCount}</strong> (recommended ~50–60)
                </span>
                <span>
                  Est. Pixel Width: <strong>{analysis.pixelWidth}px</strong> / ~600px
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full transition-all ${
                    analysis.status === 'optimal'
                      ? 'bg-emerald-500'
                      : analysis.status === 'empty'
                        ? 'bg-rose-500'
                        : 'bg-amber-500'
                  }`}
                  style={{ width: `${Math.min(100, Math.round((analysis.pixelWidth / 600) * 100))}%` }}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="meta-title-kw" className="block text-sm font-semibold text-slate-900 dark:text-white">
                  Target Keyword (Optional)
                </label>
                <input
                  id="meta-title-kw"
                  type="text"
                  value={targetKeyword}
                  onChange={(e) => setTargetKeyword(e.target.value)}
                  placeholder="e.g. SEO audit checklist"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="meta-title-brand" className="block text-sm font-semibold text-slate-900 dark:text-white">
                  Brand Name (For Suggestions)
                </label>
                <input
                  id="meta-title-brand"
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="e.g. SEO Tools Base"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                <Copy className="h-4 w-4" /> Copy Title
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <Download className="h-4 w-4" /> Export CSV
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
            </div>
          </div>

          {/* Live Search Preview */}
          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Simulated Search Preview
              </h2>
              <div className="inline-flex rounded-lg border border-slate-200 p-0.5 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setPreviewMode('desktop')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    previewMode === 'desktop'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('mobile')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    previewMode === 'mobile'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Mobile
                </button>
              </div>
            </div>

            <div
              className={`rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950 ${
                previewMode === 'mobile' ? 'max-w-[360px]' : 'w-full'
              }`}
            >
              <div className="text-xs text-slate-600 dark:text-slate-400">
                https://seotoolsbase.com › example-page
              </div>
              <div className="mt-1 truncate text-lg font-medium leading-snug text-[#1a0dab] dark:text-blue-400">
                {analysis.originalTitle || 'Your Page Title Will Appear Here'}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Simulated search snippet preview. Actual display depends on query context and device width.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${statusBadge}`}>
                Status: {analysis.status}
              </span>
              {targetKeyword.trim() && (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    analysis.keywordPresent
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                  }`}
                >
                  Keyword: {analysis.keywordPresent ? 'Found' : 'Missing'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Warnings & Recommendations */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Warnings &amp; Diagnostics
            </h2>
            {analysis.warnings.length === 0 ? (
              <p className="mt-2 text-sm text-emerald-700 dark:text-emerald-400">
                No title length or keyword warnings detected.
              </p>
            ) : (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-amber-800 dark:text-amber-300">
                {analysis.warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            )}
            <h3 className="mt-5 text-sm font-semibold text-slate-900 dark:text-white">
              Recommendations
            </h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
              {analysis.recommendations.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Alternative Title Suggestions
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Template-based ideas generated from your supplied title, keyword, and brand. Click to apply.
            </p>
            <div className="mt-3 space-y-2.5">
              {analysis.suggestions.map((s, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
                >
                  <span className="min-w-0 break-words text-sm text-slate-800 dark:text-slate-200">{s}</span>
                  <button
                    type="button"
                    onClick={() => setTitle(s)}
                    className="shrink-0 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-blue-600 shadow-sm ring-1 ring-slate-200 hover:bg-blue-50 dark:bg-slate-800 dark:text-blue-400 dark:ring-slate-700"
                  >
                    Use
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ToolLayout>
      <ToastBanner toast={toast} onClose={clearToast} />
    </>
  );
};
