import React, { useMemo, useState } from 'react';
import { Code, Download, RotateCcw, Sparkles } from 'lucide-react';
import { ToolLayout } from '../../components/common/ToolLayout';
import { ToastBanner, useToast } from '../../components/common/Toast';
import { SeoHead } from '../../components/seo/SeoHead';
import { SITE_CONFIG } from '../../config/site';
import { SEO_TOOLS } from '../../data/tools';
import { TOOL_SEO_CONTENT } from '../../data/toolSeoContent';
import { analyzeMetaDescription } from '../../tools/metaDescription';
import { exportToCsv } from '../../utils/csvExport';
import { copyToClipboard } from '../../utils/downloadFile';

const tool = SEO_TOOLS.find((t) => t.id === 'meta-description-checker')!;

export const MetaDescriptionCheckerPage: React.FC = () => {
  const [description, setDescription] = useState(
    'Analyze meta titles, descriptions, keyword density, XML sitemaps, and technical SEO factors with free browser-based tools from SEO Tools Base.'
  );
  const [targetKeyword, setTargetKeyword] = useState('SEO Tools Base');
  const [pageTopic, setPageTopic] = useState('free SEO utilities');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const { toast, showToast, clearToast } = useToast();

  const analysis = useMemo(
    () => analyzeMetaDescription(description, targetKeyword, pageTopic),
    [description, targetKeyword, pageTopic]
  );

  const handleCopyHtml = async () => {
    if (!analysis.originalDescription) {
      showToast('Enter a meta description first.', 'error');
      return;
    }
    const ok = await copyToClipboard(analysis.htmlMetaTag);
    showToast(ok ? 'HTML meta tag copied.' : 'Copy failed.', ok ? 'success' : 'error');
  };

  const handleExportCsv = () => {
    if (!analysis.originalDescription && !targetKeyword.trim()) {
      showToast('Enter a description before exporting.', 'error');
      return;
    }
    const res = exportToCsv(
      'meta-description-analysis.csv',
      [
        'Meta Description',
        'Character Count',
        'Estimated Pixel Width (px)',
        'Status',
        'Target Keyword',
        'Keyword Present',
        'Duplicate Words',
        'Warnings',
        'HTML Tag',
      ],
      [
        [
          analysis.originalDescription,
          analysis.charCount,
          analysis.pixelWidth,
          analysis.status,
          targetKeyword.trim(),
          analysis.keywordPresent ? 'Yes' : 'No',
          analysis.duplicateWords.map((d) => `${d.word} (${d.count})`).join(', '),
          analysis.warnings.join(' | '),
          analysis.htmlMetaTag,
        ],
      ]
    );
    if (!res.ok) showToast(res.error || 'Export failed.', 'error');
    else showToast('Meta description analysis exported to CSV.');
  };

  const handleReset = () => {
    setDescription('');
    setTargetKeyword('');
    setPageTopic('');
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
          'Search engines often display 140–160 characters (~920px) on desktop and ~120 characters (~680px) on mobile, though snippets may vary by query.',
          'Meta descriptions do not directly determine search rankings, but clear summaries can help users decide whether to click.',
        ]}
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <label htmlFor="meta-desc-input" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Meta Description
              </label>
              <textarea
                id="meta-desc-input"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write a concise, helpful summary of your page..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                <span>
                  Characters: <strong>{analysis.charCount}</strong> (target ~140–160)
                </span>
                <span>
                  Est. Pixel Width: <strong>{analysis.pixelWidth}px</strong> / ~920px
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
                  style={{ width: `${Math.min(100, Math.round((analysis.pixelWidth / 920) * 100))}%` }}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="meta-desc-kw" className="block text-sm font-semibold text-slate-900 dark:text-white">
                  Target Keyword (Optional)
                </label>
                <input
                  id="meta-desc-kw"
                  type="text"
                  value={targetKeyword}
                  onChange={(e) => setTargetKeyword(e.target.value)}
                  placeholder="e.g. technical SEO audit"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="meta-desc-topic" className="block text-sm font-semibold text-slate-900 dark:text-white">
                  Page Topic (For Suggestions)
                </label>
                <input
                  id="meta-desc-topic"
                  type="text"
                  value={pageTopic}
                  onChange={(e) => setPageTopic(e.target.value)}
                  placeholder="e.g. XML sitemap optimization"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Generated HTML Tag
              </div>
              <code className="mt-1 block break-all text-xs text-slate-800 dark:text-slate-200">
                {analysis.htmlMetaTag}
              </code>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyHtml}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                <Code className="h-4 w-4" /> Copy HTML Meta Tag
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
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
            </div>
          </div>

          {/* Snippet Preview */}
          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Search Snippet Preview
              </h2>
              <div className="inline-flex rounded-lg border border-slate-200 p-0.5 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setPreviewMode('desktop')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    previewMode === 'desktop' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('mobile')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    previewMode === 'mobile' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400'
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
              <div className="mt-1 text-lg font-medium text-[#1a0dab] dark:text-blue-400">
                Example Page Title — SEO Tools Base
              </div>
              <p className="mt-1 break-words text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {analysis.originalDescription || 'Your meta description will appear here.'}
              </p>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              {analysis.warnings.map((w, i) => (
                <p key={i} className="text-amber-700 dark:text-amber-300">
                  • {w}
                </p>
              ))}
              {analysis.recommendations.map((r, i) => (
                <p key={i} className="text-slate-600 dark:text-slate-300">
                  • {r}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Alternative Description Templates
            </h2>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {analysis.suggestions.map((s, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
              >
                <p className="text-sm text-slate-700 dark:text-slate-300">{s}</p>
                <button
                  type="button"
                  onClick={() => setDescription(s)}
                  className="self-start rounded-md bg-white px-3 py-1 text-xs font-semibold text-blue-600 ring-1 ring-slate-200 hover:bg-blue-50 dark:bg-slate-800 dark:text-blue-400 dark:ring-slate-700"
                >
                  Apply Description
                </button>
              </div>
            ))}
          </div>
        </div>
      </ToolLayout>
      <ToastBanner toast={toast} onClose={clearToast} />
    </>
  );
};
