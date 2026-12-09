import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { SEO_TOOLS } from '../../data/tools';
import { TOOL_SEO_CONTENT } from '../../data/toolSeoContent';
import type { SeoToolMeta } from '../../types/seo';
import { Breadcrumbs } from '../layout/Breadcrumbs';
import { ToolIcon } from './ToolIcon';

interface ToolLayoutProps {
  tool: SeoToolMeta;
  children: React.ReactNode;
  notes?: string[];
}

export const ToolLayout: React.FC<ToolLayoutProps> = ({ tool, children, notes }) => {
  const related = SEO_TOOLS.filter((t) => t.id !== tool.id && t.category === tool.category).slice(
    0,
    3
  );
  const fallbackRelated =
    related.length < 3
      ? [
          ...related,
          ...SEO_TOOLS.filter((t) => t.id !== tool.id && t.category !== tool.category).slice(
            0,
            3 - related.length
          ),
        ]
      : related;

  const seoContent = TOOL_SEO_CONTENT[tool.id];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'All Tools', to: '/tools' },
          { label: tool.name },
        ]}
      />

      <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <ToolIcon name={tool.iconName} className="h-6 w-6" />
          </span>
          <div>
            <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              {tool.category}
            </span>
          </div>
        </div>
        <h1 className="fluid-page-title font-bold tracking-tight text-slate-900 dark:text-white">
          {tool.name}
        </h1>
        <p className="max-w-3xl text-base text-slate-600 dark:text-slate-300">{tool.description}</p>
      </div>

      <div className="space-y-8">{children}</div>

      {seoContent && (
        <section className="mt-10 space-y-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              How the {tool.shortName} Works
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {seoContent.howItWorks}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Step-by-Step Instructions
              </h3>
              <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
                {seoContent.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Practical Use Cases &amp; Benefits
              </h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
                {seoContent.useCases.map((uc, i) => (
                  <li key={i}>{uc}</li>
                ))}
              </ul>
            </div>
          </div>

          {seoContent.faqs.length > 0 && (
            <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h3>
              <div className="mt-3 space-y-3">
                {seoContent.faqs.map((faq, i) => (
                  <div key={i} className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-950">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {faq.question}
                    </div>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {seoContent.relatedGuidePaths.length > 0 && (
            <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <BookOpen className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                Related SEO Guides &amp; Articles
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {seoContent.relatedGuidePaths.map((g) => (
                  <Link
                    key={g.to}
                    to={g.to}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:border-blue-400 hover:bg-blue-50 dark:border-slate-800 dark:bg-slate-950 dark:text-blue-300"
                  >
                    {g.label} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {notes && notes.length > 0 && (
        <section className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/60">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Methodology &amp; Accuracy Notes
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
            {notes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Related SEO Tools</h2>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            View all tools <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {fallbackRelated.map((item) => (
            <Link
              key={item.id}
              to={item.route}
              className="group min-w-0 rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-600"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                  <ToolIcon name={item.iconName} className="h-5 w-5" />
                </span>
                <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {item.shortName}
                </h3>
              </div>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
