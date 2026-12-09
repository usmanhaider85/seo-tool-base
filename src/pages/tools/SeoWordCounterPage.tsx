import React, { useMemo, useState } from 'react';
import { Copy, Download, RotateCcw } from 'lucide-react';
import { ToolLayout } from '../../components/common/ToolLayout';
import { ToastBanner, useToast } from '../../components/common/Toast';
import { SeoHead } from '../../components/seo/SeoHead';
import { SITE_CONFIG } from '../../config/site';
import { SEO_TOOLS } from '../../data/tools';
import { TOOL_SEO_CONTENT } from '../../data/toolSeoContent';
import { analyzeContent } from '../../tools/wordCounter';
import { exportToCsv } from '../../utils/csvExport';
import { copyToClipboard } from '../../utils/downloadFile';

const tool = SEO_TOOLS.find((t) => t.id === 'seo-word-counter')!;

export const SeoWordCounterPage: React.FC = () => {
  const [content, setContent] = useState(
    `<h1>How to Structure SEO Content</h1>\n<p>Clear structure helps readers scan your page and helps search engines understand topic hierarchy. Start with one descriptive H1 heading, then organize supporting subtopics with H2 and H3 tags.</p>\n<h2>Why Headings Matter</h2>\n<p>Descriptive headings break up long sections and provide context for each paragraph. Always write for clarity rather than chasing an arbitrary word count.</p>`
  );
  const { toast, showToast, clearToast } = useToast();

  const stats = useMemo(() => analyzeContent(content), [content]);

  const handleCopyReport = async () => {
    if (stats.wordCount === 0) {
      showToast('Enter content before copying a report.', 'error');
      return;
    }
    const report = [
      `Words: ${stats.wordCount}`,
      `Characters (with spaces): ${stats.charWithSpaces}`,
      `Characters (without spaces): ${stats.charWithoutSpaces}`,
      `Sentences: ${stats.sentenceCount}`,
      `Paragraphs: ${stats.paragraphCount}`,
      `Avg. Sentence Length: ${stats.avgSentenceLength} words`,
      `Reading Time: ${stats.readingTimeMinutes} min`,
      `Speaking Time: ${stats.speakingTimeMinutes} min`,
    ].join('\n');
    const ok = await copyToClipboard(report);
    showToast(ok ? 'Content report copied.' : 'Copy failed.', ok ? 'success' : 'error');
  };

  const handleExportCsv = () => {
    if (stats.wordCount === 0 && stats.headings.length === 0) {
      showToast('Enter text or HTML before exporting.', 'error');
      return;
    }
    const rows: (string | number)[][] = [
      ['Metric', 'Word Count', stats.wordCount, ''],
      ['Metric', 'Characters (with spaces)', stats.charWithSpaces, ''],
      ['Metric', 'Characters (without spaces)', stats.charWithoutSpaces, ''],
      ['Metric', 'Sentences', stats.sentenceCount, ''],
      ['Metric', 'Paragraphs', stats.paragraphCount, ''],
      ['Metric', 'Average Sentence Length (words)', stats.avgSentenceLength, ''],
      ['Metric', 'Reading Time (minutes)', stats.readingTimeMinutes, ''],
      ['Metric', 'Speaking Time (minutes)', stats.speakingTimeMinutes, ''],
      ...stats.headings.map((h) => ['Heading', `H${h.level}`, h.text, '']),
      ...stats.topKeywords.map((k) => ['Top Keyword', k.word, k.count, `${k.density}%`]),
    ];
    const res = exportToCsv(
      'seo-word-counter-report.csv',
      ['Section', 'Item', 'Value', 'Detail'],
      rows
    );
    if (!res.ok) showToast(res.error || 'Export failed.', 'error');
    else showToast('Content analysis exported to CSV.');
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
          'Reading time is estimated at 200 words per minute and speaking time at 130 words per minute.',
          'There is no universal word count that guarantees higher search rankings—focus on answering the user’s query thoroughly and clearly.',
        ]}
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <label htmlFor="wc-input" className="block text-sm font-semibold text-slate-900 dark:text-white">
              Paste Plain Text or HTML
            </label>
            <textarea
              id="wc-input"
              rows={10}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste article text or HTML markup..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3.5 font-mono text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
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
                onClick={() => setContent('')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
            </div>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {[
                ['Words', stats.wordCount],
                ['Chars (with spaces)', stats.charWithSpaces],
                ['Chars (no spaces)', stats.charWithoutSpaces],
                ['Sentences', stats.sentenceCount],
                ['Paragraphs', stats.paragraphCount],
                ['Avg. Sentence Len', `${stats.avgSentenceLength} w`],
                ['Reading Time', `${stats.readingTimeMinutes} min`],
                ['Speaking Time', `${stats.speakingTimeMinutes} min`],
              ].map(([label, val]) => (
                <div
                  key={String(label)}
                  className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
                  <div className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              HTML Heading Structure ({stats.headings.length})
            </h2>
            {stats.headings.length === 0 ? (
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                No HTML heading tags (&lt;h1&gt;–&lt;h6&gt;) detected in the input.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {stats.headings.map((h, i) => (
                  <li
                    key={i}
                    style={{ marginLeft: `${Math.min((h.level - 1) * 10, 40)}px` }}
                    className="flex min-w-0 items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm dark:bg-slate-950"
                  >
                    <span className="shrink-0 rounded bg-blue-100 px-1.5 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                      H{h.level}
                    </span>
                    <span className="min-w-0 break-words text-slate-800 dark:text-slate-200">{h.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Top Frequent Words
            </h2>
            {stats.topKeywords.length === 0 ? (
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Enter content to view word frequency.
              </p>
            ) : (
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800">
                    <tr>
                      <th className="py-2">Word</th>
                      <th className="py-2">Count</th>
                      <th className="py-2">Density</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {stats.topKeywords.map((kw) => (
                      <tr key={kw.word}>
                        <td className="py-2 font-medium">{kw.word}</td>
                        <td className="py-2">{kw.count}</td>
                        <td className="py-2">{kw.density}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </ToolLayout>
      <ToastBanner toast={toast} onClose={clearToast} />
    </>
  );
};
