import React, { useMemo, useState } from 'react';
import { Copy, Download, Plus, Trash2 } from 'lucide-react';
import { ToolLayout } from '../../components/common/ToolLayout';
import { ToastBanner, useToast } from '../../components/common/Toast';
import { SeoHead } from '../../components/seo/SeoHead';
import { SITE_CONFIG } from '../../config/site';
import { SEO_TOOLS } from '../../data/tools';
import { TOOL_SEO_CONTENT } from '../../data/toolSeoContent';
import {
  generateRobotsTxt,
  type RobotsRuleGroup,
  testUrlAgainstRobots,
  validateRobotsTxt,
} from '../../tools/robotsTxt';
import { exportToCsv } from '../../utils/csvExport';
import { copyToClipboard, downloadTextFile } from '../../utils/downloadFile';

const tool = SEO_TOOLS.find((t) => t.id === 'robots-txt-generator')!;

const PRESET_AGENTS = ['*', 'Googlebot', 'Bingbot', 'DuckDuckBot', 'GPTBot', 'Applebot'];

export const RobotsTxtGeneratorPage: React.FC = () => {
  const [domain, setDomain] = useState('https://example.com');
  const [groups, setGroups] = useState<RobotsRuleGroup[]>([
    {
      id: 'g-1',
      userAgent: '*',
      allow: ['/'],
      disallow: ['/admin/', '/private/'],
      crawlDelay: '',
    },
  ]);
  const [sitemapsText, setSitemapsText] = useState('https://example.com/sitemap.xml');
  const [testUrl, setTestUrl] = useState('/admin/settings');
  const [testUserAgent, setTestUserAgent] = useState('Googlebot');
  const { toast, showToast, clearToast } = useToast();

  const config = useMemo(
    () => ({
      domain,
      groups,
      sitemaps: sitemapsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    }),
    [domain, groups, sitemapsText]
  );

  const generated = useMemo(() => generateRobotsTxt(config), [config]);
  const validation = useMemo(() => validateRobotsTxt(config), [config]);
  const testResult = useMemo(
    () => testUrlAgainstRobots(config, testUrl, testUserAgent),
    [config, testUrl, testUserAgent]
  );

  const updateGroup = (id: string, patch: Partial<RobotsRuleGroup>) => {
    setGroups((prev) => prev.map((g) => (g.id === id ? { ...g, ...patch } : g)));
  };

  const addGroup = () => {
    setGroups((prev) => [
      ...prev,
      {
        id: `g-${Date.now()}`,
        userAgent: 'Googlebot',
        allow: [],
        disallow: ['/tmp/'],
        crawlDelay: '',
      },
    ]);
  };

  const removeGroup = (id: string) => {
    setGroups((prev) => prev.filter((g) => g.id !== id));
  };

  const handleCopy = async () => {
    const ok = await copyToClipboard(generated);
    showToast(ok ? 'robots.txt copied to clipboard.' : 'Copy failed.', ok ? 'success' : 'error');
  };

  const handleDownload = () => {
    downloadTextFile('robots.txt', generated, 'text/plain;charset=utf-8');
    showToast('Downloaded robots.txt.');
  };

  const handleExportCsv = () => {
    const rows: string[][] = [];
    groups.forEach((g) => {
      g.allow.filter(Boolean).forEach((p) => {
        rows.push([g.userAgent, 'Allow', p, g.crawlDelay || '', 'Rule']);
      });
      g.disallow.filter(Boolean).forEach((p) => {
        rows.push([g.userAgent, 'Disallow', p, g.crawlDelay || '', 'Rule']);
      });
    });
    rows.push([
      testUserAgent,
      testResult.allowed ? 'Allowed' : 'Blocked',
      testUrl,
      '',
      testResult.explanation,
    ]);
    const res = exportToCsv(
      'robots-txt-rules-and-test.csv',
      ['User-Agent', 'Directive / Status', 'Path / URL', 'Crawl-Delay', 'Notes'],
      rows
    );
    if (!res.ok) showToast(res.error || 'Export failed.', 'error');
    else showToast('Rules and test result exported to CSV.');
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
          'robots.txt is a crawl-management convention, NOT a security or access-control mechanism. Do not rely on it to hide confidential pages—use authentication or noindex headers instead.',
          'Not all crawlers support every directive (for example, Googlebot ignores Crawl-delay).',
        ]}
      >
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Rule Builder */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <label htmlFor="robots-domain" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Website Domain
              </label>
              <input
                id="robots-domain"
                type="url"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />

              <label htmlFor="robots-sitemaps" className="mt-4 block text-sm font-semibold text-slate-900 dark:text-white">
                Sitemap URL(s) (one per line)
              </label>
              <textarea
                id="robots-sitemaps"
                rows={2}
                value={sitemapsText}
                onChange={(e) => setSitemapsText(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            {groups.map((group, idx) => (
              <div
                key={group.id}
                className="space-y-3 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                    Rule Group #{idx + 1}
                  </h2>
                  {groups.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeGroup(group.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                      User-agent (Preset or Custom)
                    </label>
                    <div className="mt-1 flex flex-col gap-2 sm:flex-row">
                      <select
                        aria-label="User-agent preset"
                        value={PRESET_AGENTS.includes(group.userAgent) ? group.userAgent : 'custom'}
                        onChange={(e) => {
                          if (e.target.value !== 'custom') {
                            updateGroup(group.id, { userAgent: e.target.value });
                          }
                        }}
                        className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      >
                        {PRESET_AGENTS.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                        <option value="custom">Custom</option>
                      </select>
                      <input
                        type="text"
                        value={group.userAgent}
                        onChange={(e) => updateGroup(group.id, { userAgent: e.target.value })}
                        placeholder="Custom user-agent"
                        aria-label="Custom user-agent"
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                      Crawl-delay (seconds, optional)
                    </label>
                    <input
                      type="text"
                      value={group.crawlDelay || ''}
                      onChange={(e) => updateGroup(group.id, { crawlDelay: e.target.value })}
                      placeholder="e.g. 5"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                      Allow paths (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={group.allow.join('\n')}
                      onChange={(e) =>
                        updateGroup(group.id, { allow: e.target.value.split('\n') })
                      }
                      placeholder="/public/"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-2.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                      Disallow paths (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={group.disallow.join('\n')}
                      onChange={(e) =>
                        updateGroup(group.id, { disallow: e.target.value.split('\n') })
                      }
                      placeholder="/admin/"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-2.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addGroup}
              className="inline-flex items-center gap-2 rounded-lg border border-dashed border-blue-400 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/30"
            >
              <Plus className="h-4 w-4" /> Add Rule Group
            </button>
          </div>

          {/* Output & Tester */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Generated robots.txt
              </h2>
              <pre className="mt-3 max-h-64 max-w-full overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-emerald-300 dark:border-slate-800">
                {generated}
              </pre>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <Download className="h-3.5 w-3.5" /> Download robots.txt
                </button>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                >
                  <Download className="h-3.5 w-3.5" /> Export CSV
                </button>
              </div>

              {(validation.errors.length > 0 || validation.warnings.length > 0) && (
                <div className="mt-4 space-y-1.5 text-xs">
                  {validation.errors.map((err, i) => (
                    <p key={i} className="text-rose-600 dark:text-rose-400">
                      • Error: {err}
                    </p>
                  ))}
                  {validation.warnings.map((w, i) => (
                    <p key={i} className="text-amber-600 dark:text-amber-400">
                      • Note: {w}
                    </p>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Test URL Against Rules
              </h2>
              <div className="mt-3 space-y-3">
                <input
                  type="text"
                  value={testUrl}
                  onChange={(e) => setTestUrl(e.target.value)}
                  placeholder="/admin/settings"
                  aria-label="URL or path to test"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <input
                  type="text"
                  value={testUserAgent}
                  onChange={(e) => setTestUserAgent(e.target.value)}
                  placeholder="Googlebot"
                  aria-label="User-agent to simulate"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <div
                  className={`rounded-lg border p-3.5 text-sm ${
                    testResult.allowed
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                      : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                  }`}
                >
                  <div className="font-bold">
                    {testResult.allowed ? 'ALLOWED' : 'BLOCKED'} ({testResult.matchedDirective})
                  </div>
                  <p className="mt-1 text-xs">{testResult.explanation}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ToolLayout>
      <ToastBanner toast={toast} onClose={clearToast} />
    </>
  );
};
