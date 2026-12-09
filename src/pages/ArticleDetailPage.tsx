import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SeoHead } from '../components/seo/SeoHead';
import { SITE_CONFIG } from '../config/site';
import { getArticleBySlug, SEO_ARTICLES } from '../data/articles';
import { SEO_TOOLS } from '../data/tools';
import { NotFoundPage } from './StaticPages';

export const ArticleDetailPage: React.FC<{ expectedKind: 'blog' | 'guide' }> = ({
  expectedKind,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article || article.kind !== expectedKind) {
    return <NotFoundPage />;
  }

  const basePath = expectedKind === 'guide' ? '/seo-guides' : '/blog';
  const parentLabel = expectedKind === 'guide' ? 'SEO Guides' : 'Blog';
  const relatedTools = SEO_TOOLS.filter((t) => article.relatedToolRoutes.includes(t.route));
  const relatedArticles = SEO_ARTICLES.filter((a) => article.relatedSlugs.includes(a.slug));

  return (
    <>
      <SeoHead
        title={`${article.title} | ${SITE_CONFIG.name}`}
        description={article.metaDescription}
        canonicalPath={`${basePath}/${article.slug}`}
        ogType="article"
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': expectedKind === 'guide' ? 'Article' : 'BlogPosting',
            headline: article.title,
            description: article.metaDescription,
            datePublished: article.publishedAt,
            ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
            author: { '@type': 'Organization', name: article.author },
            publisher: { '@type': 'Organization', name: SITE_CONFIG.name },
            mainEntityOfPage: `${SITE_CONFIG.domain}${basePath}/${article.slug}`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
              { '@type': 'ListItem', position: 2, name: parentLabel, item: `${SITE_CONFIG.domain}${basePath}` },
              { '@type': 'ListItem', position: 3, name: article.title, item: `${SITE_CONFIG.domain}${basePath}/${article.slug}` },
            ],
          },
        ]}
      />

      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: parentLabel, to: basePath },
            { label: article.title },
          ]}
        />

        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            {article.category}
          </span>
          <h1 className="fluid-page-title mt-3 font-extrabold tracking-tight text-slate-900 dark:text-white">
            {article.title}
          </h1>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span>By {article.author}</span>
            <span>Published: {article.publishedAt}</span>
            {article.updatedAt && <span>Updated: {article.updatedAt}</span>}
            <span>{article.readingTimeMinutes} min read</span>
          </div>
        </header>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <p className="text-lg font-medium text-slate-800 dark:text-slate-200">
            {article.introduction}
          </p>

          {article.sections.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              {sec.level === 2 ? (
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {sec.heading}
                </h2>
              ) : (
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {sec.heading}
                </h3>
              )}
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
              {sec.bullets && (
                <ul className="list-disc space-y-2 pl-6">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
              {sec.codeExample && (
                <pre className="max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-emerald-300 dark:border-slate-800">
                  {sec.codeExample}
                </pre>
              )}
            </section>
          ))}

          {article.faqs && article.faqs.length > 0 && (
            <section className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h2>
              <div className="mt-4 space-y-4">
                {article.faqs.map((faq, i) => (
                  <div key={i}>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {faq.question}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {relatedTools.length > 0 && (
            <section className="rounded-xl border border-blue-200 bg-blue-50/60 p-6 dark:border-blue-900 dark:bg-blue-950/30">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Try Related SEO Tools
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {relatedTools.map((t) => (
                  <Link
                    key={t.id}
                    to={t.route}
                    className="flex items-center justify-between rounded-lg border border-blue-200 bg-white p-3.5 text-sm font-semibold text-blue-700 hover:bg-blue-50 dark:border-blue-800 dark:bg-slate-900 dark:text-blue-300"
                  >
                    <span>{t.name}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {article.officialReferences.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Official References
              </h2>
              <ul className="mt-2 space-y-1.5 text-sm">
                {article.officialReferences.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex max-w-full items-center gap-1.5 break-words text-blue-600 hover:underline dark:text-blue-400"
                    >
                      <span className="break-words">{ref.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {relatedArticles.length > 0 && (
            <section className="border-t border-slate-200 pt-8 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Related Reading</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/${rel.kind === 'guide' ? 'seo-guides' : 'blog'}/${rel.slug}`}
                    className="rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {rel.category}
                    </div>
                    <div className="mt-1 font-bold text-slate-900 dark:text-white">{rel.title}</div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
};
