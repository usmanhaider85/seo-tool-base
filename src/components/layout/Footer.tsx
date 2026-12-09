import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';
import { SEO_TOOLS } from '../../data/tools';
import { SITE_CONFIG } from '../../config/site';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-bold text-slate-900 dark:text-white"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-lg">{SITE_CONFIG.name}</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {SITE_CONFIG.tagline} Built for transparent, privacy-friendly, browser-side technical
              and on-page SEO analysis.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Popular Tools
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {SEO_TOOLS.slice(0, 5).map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={tool.route}
                    className="inline-block py-0.5 text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {tool.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Technical &amp; Schema
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {SEO_TOOLS.slice(5).map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={tool.route}
                    className="inline-block py-0.5 text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {tool.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Resources &amp; Legal
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/tools" className="inline-block py-0.5 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400">
                  All 10 SEO Tools
                </Link>
              </li>
              <li>
                <Link to="/seo-guides" className="inline-block py-0.5 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400">
                  SEO Guides
                </Link>
              </li>
              <li>
                <Link to="/blog" className="inline-block py-0.5 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400">
                  SEO Blog
                </Link>
              </li>
              <li>
                <Link to="/about" className="inline-block py-0.5 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-block py-0.5 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="inline-block py-0.5 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="inline-block py-0.5 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="inline-block py-0.5 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/sitemap" className="inline-block py-0.5 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400">
                  HTML Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>&copy; {year} {SITE_CONFIG.name}. All rights reserved.</p>
          <p>Client-side SEO utilities. No registration or tracking required.</p>
        </div>
      </div>
    </footer>
  );
};
