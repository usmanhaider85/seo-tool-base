import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SeoHead } from '../components/seo/SeoHead';
import { getArticlesByKind } from '../data/articles';

export const ArticleListPage: React.FC<{ kind: 'blog' | 'guide' }> = ({ kind }) => {
  const articles = useMemo(() => getArticlesByKind(kind), [kind]);
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const matchCat = selectedCategory === 'All' || a.category === selectedCategory;
      const matchQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [articles, selectedCategory, query]);

  const isGuide = kind === 'guide';
  const pageTitle = isGuide ? 'SEO Guides' : 'SEO Blog';
  const basePath = isGuide ? '/seo-guides' : '/blog';

  return (
    <>
      <SeoHead
        title={`${pageTitle} | Practical SEO Tutorials & Articles | SEO Tools Base`}
        description={
          isGuide
            ? 'In-depth, practical SEO guides covering technical SEO, meta tags, robots.txt, XML sitemaps, and JSON-LD structured data.'
            : 'Original SEO articles covering keyword density, on-page optimization, image SEO, site audits, and common SEO mistakes.'
        }
        canonicalPath={basePath}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: pageTitle }]} />

        <div className="mb-8">
          <h1 className="fluid-page-title font-bold tracking-tight text-slate-900 dark:text-white">
            {pageTitle}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-300">
            {isGuide
              ? 'Step-by-step technical and on-page SEO guides with examples and official references.'
              : 'Actionable articles on content optimization, keyword analysis, and website health.'}
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${pageTitle.toLowerCase()}...`}
              aria-label={`Search ${pageTitle}`}
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-sm text-slate-500">No articles matched your filter.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((art) => (
              <Link
                key={art.slug}
                to={`${basePath}/${art.slug}`}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    {art.category}
                  </span>
                  <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                    {art.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{art.excerpt}</p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>{art.publishedAt}</span>
                  <span>{art.readingTimeMinutes} min read</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
};
