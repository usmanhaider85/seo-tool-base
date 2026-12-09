import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  Lock,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';
import { ToolIcon } from '../components/common/ToolIcon';
import { SeoHead } from '../components/seo/SeoHead';
import { SITE_CONFIG } from '../config/site';
import { SEO_ARTICLES } from '../data/articles';
import { SEO_TOOLS, TOOL_CATEGORIES } from '../data/tools';

const HOME_FAQS = [
  {
    q: 'Are all tools on SEO Tools Base really free?',
    a: 'Yes. All 10 SEO utilities run free of charge with no user registration, subscription, or paywall.',
  },
  {
    q: 'Do you store the text or URLs I analyze?',
    a: 'No. Nine of the ten tools run 100% locally in your browser. Only Live URL Mode in the Website SEO Audit Checker sends the requested URL through our stateless Cloudflare Worker to fetch its HTML.',
  },
  {
    q: 'Can I export my analysis results?',
    a: 'Yes. Every tool includes a UTF-8 CSV export with Excel/Google Sheets compatibility, and code generators also provide native .txt, .xml, .json, or .html downloads.',
  },
  {
    q: 'Do these tools guarantee higher Google rankings?',
    a: 'No tool can guarantee search rankings. Our tools provide accurate measurements, validation, and technical checks based on web standards so you can make informed improvements.',
  },
];

export const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return SEO_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const popularTools = useMemo(() => SEO_TOOLS.filter((t) => t.popular), []);
  const latestArticles = useMemo(() => SEO_ARTICLES.slice(0, 6), []);

  return (
    <>
      <SeoHead
        title="SEO Tools Base | Free SEO Tools &amp; Website SEO Analyzer"
        description="Free browser-based SEO tools and website SEO analyzer. Check meta titles, meta descriptions, keyword density, word count, Google SERP previews, robots.txt, XML sitemaps, schema markup, and Open Graph tags."
        canonicalPath="/"
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.domain,
            logo: `${SITE_CONFIG.domain}/favicon.svg`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.domain,
            potentialAction: {
              '@type': 'SearchAction',
              target: `${SITE_CONFIG.domain}/tools?q={search_term_string}`,
              'query-input': 'required name=search_term_string',
            },
          },
        ]}
      />

      {/* 1-4. Hero Section + Main Headline + Description + Search Bar */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-800">
              <Sparkles className="h-3.5 w-3.5" /> 10 Free Browser-Based SEO Utilities
            </span>
            <h1 className="fluid-hero-title mt-4 font-extrabold tracking-tight text-slate-900 dark:text-white">
              Free SEO Tools to Improve Your Website
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {SITE_CONFIG.tagline} Use our free online SEO analyzer and utilities to inspect meta
              titles and descriptions, calculate keyword density, simulate Google SERP snippets,
              generate robots.txt and XML sitemaps, validate JSON-LD schema, and export CSV reports.
            </p>

            {/* Search bar for finding tools */}
            <div className="mt-8">
              <div className="relative mx-auto max-w-xl">
                <Search className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search SEO tools (e.g., meta title, sitemap, schema, audit)..."
                  aria-label="Search SEO tools"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 shadow-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/15 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-950"
                />
              </div>

              {searchQuery.trim() && (
                <div className="mx-auto mt-4 max-w-2xl rounded-xl border border-slate-200 bg-white p-4 text-left shadow-md dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Search Results ({filteredTools.length})
                  </div>
                  {filteredTools.length === 0 ? (
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      No tools matched "{searchQuery}". Try "meta", "sitemap", "schema", or "audit".
                    </p>
                  ) : (
                    <div className="grid gap-2 sm:grid-cols-2">
                      {filteredTools.map((tool) => (
                        <Link
                          key={tool.id}
                          to={tool.route}
                          className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-200 p-2.5 hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-800 dark:hover:border-blue-600 dark:hover:bg-slate-950"
                        >
                          <span className="shrink-0 rounded-md bg-blue-100 p-1.5 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                            <ToolIcon name={tool.iconName} className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                              {tool.shortName}
                            </div>
                            <div className="truncate text-xs text-slate-500">{tool.category}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/seo-audit-checker"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                Run Free SEO Audit <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Browse All 10 Tools
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Popular SEO Tools */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Popular SEO Tools
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Frequently used utilities for daily on-page and technical SEO checks.
            </p>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            View all tools <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popularTools.map((tool) => (
            <Link
              key={tool.id}
              to={tool.route}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-600"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                    <ToolIcon name={tool.iconName} className="h-5 w-5" />
                  </span>
                  {tool.badge && (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {tool.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {tool.description}
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
                Open Tool <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. All 10 SEO Tools */}
      <section className="border-y border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              All 10 SEO Tools
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Complete suite of free, functional SEO analysis and generator tools.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {SEO_TOOLS.map((tool) => (
              <Link
                key={tool.id}
                to={tool.route}
                className="group min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-4 transition-all hover:border-blue-400 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-600"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                  <ToolIcon name={tool.iconName} className="h-4 w-4" />
                </span>
                <h3 className="mt-3 text-sm font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {tool.shortName}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                  {tool.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Tool Category Sections */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Explore Tools by Category
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TOOL_CATEGORIES.map((cat) => {
            const items = SEO_TOOLS.filter((t) => t.category === cat.name);
            return (
              <div
                key={cat.name}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{cat.name}</h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{cat.description}</p>
                <ul className="mt-4 space-y-2">
                  {items.map((t) => (
                    <li key={t.id}>
                      <Link
                        to={t.route}
                        className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                      >
                        <ArrowRight className="h-3.5 w-3.5" /> {t.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. Why Choose SEO Tools Base? */}
      <section className="border-y border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Why Choose SEO Tools Base?
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Zap,
                title: 'Instant Browser Processing',
                desc: 'Calculations run locally in your browser with zero wait times or login walls.',
              },
              {
                icon: FileSpreadsheet,
                title: 'Real CSV & Code Exports',
                desc: 'Export UTF-8 CSV reports with formula-injection protection plus native XML, TXT, JSON, and HTML.',
              },
              {
                icon: Lock,
                title: 'Privacy-Respecting Design',
                desc: 'No account creation, no paywalls, and no unnecessary data collection.',
              },
              {
                icon: CheckCircle2,
                title: 'Standards-Based Accuracy',
                desc: 'Built around RFC 9309 robots.txt rules, sitemaps.org specs, and Schema.org vocabulary.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <item.icon className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. How to Improve Your Website SEO */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          How to Improve Your Website SEO
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              step: '1. Audit Technical Foundations',
              desc: 'Use the Website SEO Audit Checker, Robots.txt Generator, and XML Sitemap Generator to confirm pages are crawlable and indexable.',
            },
            {
              step: '2. Refine Titles & Snippets',
              desc: 'Check pixel widths and keyword placement with the Meta Title Checker, Meta Description Checker, and SERP Snippet Preview.',
            },
            {
              step: '3. Structure Content & Schema',
              desc: 'Review heading hierarchy and word usage with the SEO Word Counter, Keyword Density Checker, and Schema Markup Generator.',
            },
          ].map((s) => (
            <div
              key={s.step}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="text-base font-bold text-blue-600 dark:text-blue-400">{s.step}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Latest SEO Guides and Articles */}
      <section className="border-y border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Latest SEO Guides and Articles
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Practical tutorials and technical references written for clarity.
              </p>
            </div>
            <div className="flex gap-4 text-sm font-semibold">
              <Link to="/seo-guides" className="text-blue-600 hover:underline dark:text-blue-400">
                SEO Guides
              </Link>
              <Link to="/blog" className="text-blue-600 hover:underline dark:text-blue-400">
                All Blog Articles
              </Link>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((art) => (
              <Link
                key={art.slug}
                to={`/${art.kind === 'guide' ? 'seo-guides' : 'blog'}/${art.slug}`}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-blue-400 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {art.category}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {art.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{art.excerpt}</p>
                </div>
                <div className="mt-4 text-xs font-medium text-slate-500">
                  {art.publishedAt} • {art.readingTimeMinutes} min read
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Frequently Asked Questions */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQS.map((faq) => (
            <div
              key={faq.q}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 12. Final Call to Action */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-slate-900 px-6 py-12 text-center text-white sm:px-12 dark:bg-blue-950/70 dark:ring-1 dark:ring-blue-800">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Ready to Audit and Optimize Your Pages?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Start with our Website SEO Audit Checker or explore all 10 browser-based SEO utilities.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/seo-audit-checker"
              className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
            >
              Start SEO Audit
            </Link>
            <Link
              to="/tools"
              className="rounded-lg border border-slate-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Explore All Tools
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
