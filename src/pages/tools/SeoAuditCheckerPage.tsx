import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Globe,
  Code2,
  Printer,
  XCircle,
} from 'lucide-react';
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
import { auditHtmlDocument, type SeoAuditReport } from '../../tools/seoAudit';
import { exportToCsv } from '../../utils/csvExport';
import { downloadTextFile } from '../../utils/downloadFile';
import { isValidHttpUrl } from '../../utils/seoHelpers';

const tool = SEO_TOOLS.find((t) => t.id === 'seo-audit-checker')!;

const SAMPLE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Example Technical SEO Guide | Example Site</title>
  <meta name="description" content="A practical technical SEO checklist covering meta tags, headings, canonicals, structured data, and crawlability." />
  <link rel="canonical" href="https://example.com/technical-seo-guide" />
  <meta property="og:title" content="Example Technical SEO Guide" />
  <meta property="og:description" content="A practical technical SEO checklist." />
  <meta property="og:image" content="https://example.com/og.png" />
  <script type="application/ld+json">{"@context":"https://schema.org","@type":"Article","headline":"Example Technical SEO Guide"}</script>
</head>
<body>
  <h1>Technical SEO Checklist</h1>
  <h2>On-Page Fundamentals</h2>
  <p>Review your titles, descriptions, and internal links.</p>
  <img src="/diagram.png" alt="Technical SEO architecture diagram" />
  <a href="/tools">Explore Tools</a>
  <a href="https://developers.google.com/search">Google Search Central</a>
</body>
</html>`;

export const SeoAuditCheckerPage: React.FC = () => {
  const [mode, setMode] = useState<'url' | 'html'>('html');
  const [urlInput, setUrlInput] = useState('https://example.com');
  const [htmlInput, setHtmlInput] = useState(SAMPLE_HTML);
  const [loading, setLoading] = useState(false);
  const [workerError, setWorkerError] = useState<string | null>(null);
  const [report, setReport] = useState<SeoAuditReport>(() =>
    auditHtmlDocument(SAMPLE_HTML, { mode: 'html' })
  );
  const { toast, showToast, clearToast } = useToast();

  const handleRunHtmlAudit = () => {
    setWorkerError(null);
    if (!htmlInput.trim()) {
      showToast('Paste HTML markup to audit.', 'error');
      return;
    }
    const next = auditHtmlDocument(htmlInput, { mode: 'html' });
    setReport(next);
    showToast('HTML SEO audit completed.');
  };

  const handleRunUrlAudit = async () => {
    setWorkerError(null);
    const trimmed = urlInput.trim();
    if (!isValidHttpUrl(trimmed)) {
      setWorkerError('Please enter a valid http:// or https:// URL.');
      return;
    }

    if (!SITE_CONFIG.auditWorkerUrl) {
      setWorkerError(
        'Live URL auditing requires configuring VITE_AUDIT_WORKER_URL pointing to the deployed Cloudflare Worker (see DEPLOYMENT.md). Use "Paste HTML" mode right now for instant client-side auditing.'
      );
      return;
    }

    setLoading(true);
    try {
      const endpoint = `${SITE_CONFIG.auditWorkerUrl.replace(/\/$/, '')}/?url=${encodeURIComponent(
        trimmed
      )}`;
      const res = await fetch(endpoint, { method: 'GET' });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `Worker returned HTTP ${res.status}`);
      }
      const next = auditHtmlDocument(data.html, {
        baseUrl: trimmed,
        mode: 'url',
        httpStatus: data.status,
        redirected: data.redirected,
        finalUrl: data.finalUrl,
      });
      setReport(next);
      showToast('Live URL SEO audit completed.');
    } catch (err) {
      setWorkerError(
        err instanceof Error ? err.message : 'Unable to fetch URL via audit worker.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleExportCsv = () => {
    if (!report || report.checks.length === 0) {
      showToast('Run an audit before exporting.', 'error');
      return;
    }
    const res = exportToCsv(
      'seo-audit-report.csv',
      [
        'Source',
        'Category',
        'Check Name',
        'Status',
        'Priority',
        'Observed Value',
        'Explanation',
        'Recommended Fix',
      ],
      report.checks.map((c) => [
        report.sourceLabel,
        c.category,
        c.name,
        c.status.toUpperCase(),
        c.priority,
        c.observedValue,
        c.explanation,
        c.recommendation,
      ])
    );
    if (!res.ok) showToast(res.error || 'Export failed.', 'error');
    else showToast('SEO audit report exported to CSV.');
  };

  const handleDownloadJson = () => {
    downloadTextFile(
      'seo-audit-report.json',
      JSON.stringify(report, null, 2),
      'application/json'
    );
    showToast('Downloaded seo-audit-report.json.');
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
          'This tool performs single-page on-page HTML & technical SEO checks. It does not measure Core Web Vitals, backlink profiles, or crawl an entire multi-page domain.',
          'Live URL fetching uses a hardened Cloudflare Worker that blocks private networks, localhost, non-HTTP(S) protocols, and oversized responses.',
        ]}
      >
        {/* Mode Switch & Input */}
        <div className="no-print rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('html')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${
                mode === 'html'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Code2 className="h-4 w-4" /> Paste HTML Mode
            </button>
            <button
              type="button"
              onClick={() => setMode('url')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${
                mode === 'url'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Globe className="h-4 w-4" /> Live URL Mode (Worker)
            </button>
          </div>

          {mode === 'url' ? (
            <div className="space-y-3">
              <label htmlFor="audit-url" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Target Page URL
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="audit-url"
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://example.com/page"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleRunUrlAudit}
                  className="shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {loading ? 'Auditing...' : 'Run URL Audit'}
                </button>
              </div>
              {workerError && (
                <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200">
                  {workerError}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <label htmlFor="audit-html" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Paste Full Page HTML
              </label>
              <textarea
                id="audit-html"
                rows={7}
                value={htmlInput}
                onChange={(e) => setHtmlInput(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <button
                type="button"
                onClick={handleRunHtmlAudit}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Run HTML SEO Audit
              </button>
            </div>
          )}
        </div>

        {/* Visual Audit Report */}
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Overall On-Page Score
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span
                    className={`text-5xl font-extrabold ${
                      report.overallScore >= 80
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : report.overallScore >= 55
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {report.overallScore}
                  </span>
                  <span className="text-lg text-slate-400">/ 100</span>
                </div>
                <p className="mt-2 truncate text-xs text-slate-500">
                  Source: {report.sourceLabel}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-emerald-50 p-3 dark:bg-emerald-950/40">
                  <div className="text-lg font-bold text-emerald-700 dark:text-emerald-300">
                    {report.passedCount}
                  </div>
                  <div className="text-xs text-emerald-800 dark:text-emerald-200">Passed</div>
                </div>
                <div className="rounded-lg bg-amber-50 p-3 dark:bg-amber-950/40">
                  <div className="text-lg font-bold text-amber-700 dark:text-amber-300">
                    {report.warningCount}
                  </div>
                  <div className="text-xs text-amber-800 dark:text-amber-200">Warnings</div>
                </div>
                <div className="rounded-lg bg-rose-50 p-3 dark:bg-rose-950/40">
                  <div className="text-lg font-bold text-rose-700 dark:text-rose-300">
                    {report.errorCount}
                  </div>
                  <div className="text-xs text-rose-800 dark:text-rose-200">Errors</div>
                </div>
              </div>

              <div className="no-print mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Download className="h-3.5 w-3.5" /> Export CSV
                </button>
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                >
                  <Download className="h-3.5 w-3.5" /> Download JSON
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                >
                  <Printer className="h-3.5 w-3.5" /> Print Report
                </button>
              </div>
            </div>

            <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Category Scores
              </h2>
              <div className="h-64 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={report.categoryScores}
                    margin={{ top: 8, right: 12, left: -12, bottom: 32 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                    <XAxis
                      dataKey="category"
                      tick={{ fontSize: 10 }}
                      interval={0}
                      angle={-20}
                      textAnchor="end"
                      height={56}
                    />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="score" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Detailed Checks */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 text-base font-bold text-slate-900 dark:text-white">
              Detailed Audit Findings ({report.checks.length} Checks)
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {report.checks.map((check) => (
                <div key={check.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      {check.status === 'pass' ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                      ) : check.status === 'warning' ? (
                        <AlertTriangle className="h-5 w-5 shrink-0 text-amber-500" />
                      ) : (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                      )}
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {check.name}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {check.category}
                      </span>
                      <span className="rounded bg-blue-50 px-2 py-0.5 font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                        Priority: {check.priority}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 pl-4 text-sm sm:pl-7">
                    <p className="break-words font-mono text-xs text-slate-700 dark:text-slate-300">
                      Observed: {check.observedValue}
                    </p>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">{check.explanation}</p>
                    <p className="mt-1 text-xs font-medium text-blue-700 dark:text-blue-400">
                      Recommendation: {check.recommendation}
                    </p>
                  </div>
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
