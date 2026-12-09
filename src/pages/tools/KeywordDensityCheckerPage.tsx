import React, { useMemo, useState } from 'react';
import { Copy, Download, RotateCcw } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ToolLayout } from '../../components/common/ToolLayout';
import { ToastBanner, useToast } from '../../components/common/Toast';
import { SeoHead } from '../../components/seo/SeoHead';
import { SITE_CONFIG } from '../../config/site';
import { SEO_TOOLS } from '../../data/tools';
import { TOOL_SEO_CONTENT } from '../../data/toolSeoContent';
import { analyzeKeywordDensity, type KeywordStat } from '../../tools/keywordDensity';
import { exportToCsv } from '../../utils/csvExport';
import { copyToClipboard } from '../../utils/downloadFile';

const tool = SEO_TOOLS.find((t) => t.id === 'keyword-density-checker')!;

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export const KeywordDensityCheckerPage: React.FC = () => {
  const [text, setText] = useState(
    'Technical SEO helps search engines crawl and index your website efficiently. Good technical SEO includes clean URLs, XML sitemaps, structured data, and descriptive meta tags. When your technical SEO foundation is strong, your content has a clearer path to discovery.'
  );
  const [targetKeyword, setTargetKeyword] = useState('technical SEO');
  const [excludeStopWords, setExcludeStopWords] = useState(true);
  const [activeTab, setActiveTab] = useState<1 | 2 | 3>(1);
  const [sortBy, setSortBy] = useState<'frequency' | 'alphabetical'>('frequency');
  const [highlightedPhrase, setHighlightedPhrase] = useState('technical SEO');
  const { toast, showToast, clearToast } = useToast();

  const result = useMemo(
    () => analyzeKeywordDensity(text, { targetKeyword, excludeStopWords }),
    [text, targetKeyword, excludeStopWords]
  );

  const activeRows: KeywordStat[] = useMemo(() => {
    const raw =
      activeTab === 1 ? result.oneWord : activeTab === 2 ? result.twoWord : result.threeWord;
    const copy = [...raw];
    if (sortBy === 'alphabetical') {
      copy.sort((a, b) => a.phrase.localeCompare(b.phrase));
    } else {
      copy.sort((a, b) => b.count - a.count || a.phrase.localeCompare(b.phrase));
    }
    return copy.slice(0, 30);
  }, [result, activeTab, sortBy]);

  const chartData = useMemo(
    () => activeRows.slice(0, 10).map((r) => ({ name: r.phrase, count: r.count, density: r.density })),
    [activeRows]
  );

  const highlightedSegments = useMemo(() => {
    const phrase = highlightedPhrase.trim();
    if (!phrase || !text) return [{ text, match: false }];
    const regex = new RegExp(`(${escapeRegex(phrase)})`, 'gi');
    return text.split(regex).map((part) => ({
      text: part,
      match: part.toLowerCase() === phrase.toLowerCase(),
    }));
  }, [text, highlightedPhrase]);

  const handleExportCsv = () => {
    const allRows = [...result.oneWord, ...result.twoWord, ...result.threeWord];
    if (allRows.length === 0) {
      showToast('No keyword data available to export.', 'error');
      return;
    }
    const res = exportToCsv(
      'keyword-density-analysis.csv',
      ['N-Gram', 'Phrase', 'Occurrences', 'Density (%)', 'Total Words'],
      allRows.map((r) => [`${r.ngram}-word`, r.phrase, r.count, r.density, result.totalWords])
    );
    if (!res.ok) showToast(res.error || 'Export failed.', 'error');
    else showToast('Keyword density report exported to CSV.');
  };

  const handleCopyReport = async () => {
    if (result.totalWords === 0) {
      showToast('Enter text to generate a report.', 'error');
      return;
    }
    const lines = [
      `Total Words: ${result.totalWords} | Unique Words: ${result.uniqueWords}`,
      result.targetKeyword
        ? `Target "${result.targetKeyword}": ${result.targetCount}x (${result.targetDensity}%)`
        : '',
      '',
      `Top ${activeTab}-Word Phrases:`,
      ...activeRows.slice(0, 15).map((r) => `- ${r.phrase}: ${r.count} (${r.density}%)`),
    ].filter(Boolean);
    const ok = await copyToClipboard(lines.join('\n'));
    showToast(ok ? 'Report copied to clipboard.' : 'Copy failed.', ok ? 'success' : 'error');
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
          'Density formula: (Keyword or Phrase Occurrences / Total Words) × 100. Punctuation is stripped and text is normalized to lowercase before counting.',
          'Multi-word phrases (2-word and 3-word) are counted using an overlapping sliding window across consecutive word tokens.',
        ]}
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <label htmlFor="kd-text" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Content to Analyze
              </label>
              <textarea
                id="kd-text"
                rows={7}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your article or page copy here..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 p-3.5 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="kd-target" className="block text-sm font-semibold text-slate-900 dark:text-white">
                  Target Keyword / Phrase
                </label>
                <input
                  id="kd-target"
                  type="text"
                  value={targetKeyword}
                  onChange={(e) => {
                    setTargetKeyword(e.target.value);
                    setHighlightedPhrase(e.target.value);
                  }}
                  placeholder="e.g. technical SEO"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div className="flex items-end pb-1">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={excludeStopWords}
                    onChange={(e) => setExcludeStopWords(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600"
                  />
                  Filter common stop words
                </label>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyReport}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                <Copy className="h-4 w-4" /> Copy Report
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
                  setText('');
                  setTargetKeyword('');
                  setHighlightedPhrase('');
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
            </div>
          </div>

          {/* Summary & Highlighted Preview */}
          <div className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Keyword Summary
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <div className="text-xs text-slate-500">Total Words</div>
                <div className="text-xl font-bold text-slate-900 dark:text-white">
                  {result.totalWords}
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <div className="text-xs text-slate-500">Unique Words</div>
                <div className="text-xl font-bold text-slate-900 dark:text-white">
                  {result.uniqueWords}
                </div>
              </div>
              <div className="col-span-2 rounded-lg border border-blue-200 bg-blue-50/70 p-3 dark:border-blue-900 dark:bg-blue-950/40">
                <div className="text-xs text-blue-700 dark:text-blue-300">
                  Target Keyword: {result.targetKeyword || 'None entered'}
                </div>
                <div className="mt-1 text-lg font-bold text-blue-900 dark:text-white">
                  {result.targetCount} occurrence(s) — {result.targetDensity}% density
                </div>
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
                <span>Content Highlighting</span>
                {highlightedPhrase && <span>Highlighting: "{highlightedPhrase}"</span>}
              </div>
              <div className="max-h-40 overflow-y-auto break-words rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                {text ? (
                  highlightedSegments.map((seg, i) =>
                    seg.match ? (
                      <mark
                        key={i}
                        className="rounded bg-amber-200 px-0.5 text-slate-900 dark:bg-amber-500/40 dark:text-white"
                      >
                        {seg.text}
                      </mark>
                    ) : (
                      <React.Fragment key={i}>{seg.text}</React.Fragment>
                    )
                  )
                ) : (
                  <span className="text-slate-400">Highlighted text preview appears here.</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Chart & Table */}
        {chartData.length > 0 && (
          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
              Top {activeTab}-Word Phrase Frequency
            </h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} interval={0} angle={-15} textAnchor="end" />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#2563eb" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-lg border border-slate-200 p-1 dark:border-slate-700">
              {([1, 2, 3] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setActiveTab(n)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    activeTab === n ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {n}-Word Phrases
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500">Sort by:</span>
              <button
                type="button"
                onClick={() => setSortBy('frequency')}
                className={`rounded px-2.5 py-1 font-medium ${
                  sortBy === 'frequency'
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                Frequency
              </button>
              <button
                type="button"
                onClick={() => setSortBy('alphabetical')}
                className={`rounded px-2.5 py-1 font-medium ${
                  sortBy === 'alphabetical'
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                A–Z
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800">
                <tr>
                  <th className="py-2.5 pr-4">Phrase</th>
                  <th className="py-2.5 px-4">Count</th>
                  <th className="py-2.5 px-4">Density (%)</th>
                  <th className="py-2.5 pl-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {activeRows.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-slate-500">
                      Enter text above to see phrase counts.
                    </td>
                  </tr>
                ) : (
                  activeRows.map((row) => (
                    <tr key={row.phrase} className="hover:bg-slate-50 dark:hover:bg-slate-950/60">
                      <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-white">
                        {row.phrase}
                      </td>
                      <td className="py-2.5 px-4">{row.count}</td>
                      <td className="py-2.5 px-4">{row.density}%</td>
                      <td className="py-2.5 pl-4 text-right">
                        <button
                          type="button"
                          onClick={() => setHighlightedPhrase(row.phrase)}
                          className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                        >
                          Highlight
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </ToolLayout>
      <ToastBanner toast={toast} onClose={clearToast} />
    </>
  );
};
