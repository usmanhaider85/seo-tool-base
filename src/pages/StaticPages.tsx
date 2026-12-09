import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SeoHead } from '../components/seo/SeoHead';
import { SITE_CONFIG } from '../config/site';
import { getArticlesByKind } from '../data/articles';
import { SEO_TOOLS } from '../data/tools';

export const AboutPage: React.FC = () => (
  <>
    <SeoHead
      title="About Us | SEO Tools Base"
      description="Learn about SEO Tools Base, our mission to provide free, transparent, browser-based SEO utilities, and how our tools work."
      canonicalPath="/about"
    />
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
      <h1 className="fluid-page-title font-bold text-slate-900 dark:text-white">About SEO Tools Base</h1>
      <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
        <p>
          <strong>SEO Tools Base</strong> is an independent collection of free technical and on-page
          SEO utilities built for website owners, developers, and content editors.
        </p>
        <p>
          Our goal is straightforward: provide accurate, standards-based SEO diagnostics without
          subscriptions, account walls, or inflated marketing claims. Nine of our ten tools run
          entirely inside your browser, while live URL audits use a security-hardened Cloudflare
          Worker.
        </p>
        <h2 className="pt-4 text-xl font-bold text-slate-900 dark:text-white">
          Our Engineering Principles
        </h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Real calculations based on documented specifications (RFC 9309, sitemaps.org, Schema.org).</li>
          <li>Transparent limitations—we clearly distinguish simulations from search engine guarantees.</li>
          <li>UTF-8 CSV exports with spreadsheet formula-injection protection across every tool.</li>
        </ul>
      </div>
    </div>
  </>
);

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).'),
  email: z.string().trim().email('Please enter a valid email address.'),
  subject: z.string().trim().min(3, 'Please enter a subject (at least 3 characters).'),
  message: z.string().trim().min(10, 'Please enter a message (at least 10 characters).'),
});

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ type: 'success' | 'info' | 'error'; text: string } | null>(
    null
  );
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0] || '');
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      });
      setErrors(nextErrors);
      return;
    }
    setErrors({});

    if (!SITE_CONFIG.contactEndpoint) {
      setStatus({
        type: 'info',
        text: `Form delivery is not connected to a backend endpoint in this static build (configure VITE_CONTACT_ENDPOINT to enable live submission). You can reach us directly at ${SITE_CONFIG.email}.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(SITE_CONFIG.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error(`Server responded with HTTP ${res.status}`);
      setStatus({ type: 'success', text: 'Your message has been sent. Thank you for contacting us.' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to send message.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Us | SEO Tools Base"
        description="Get in touch with the SEO Tools Base team for feedback, bug reports, or documentation questions."
        canonicalPath="/contact"
      />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />
        <h1 className="fluid-page-title font-bold text-slate-900 dark:text-white">Contact Us</h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
          Have a suggestion, bug report, or question about our SEO utilities? Send us a message
          below or email{' '}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-blue-600 hover:underline dark:text-blue-400">
            {SITE_CONFIG.email}
          </a>
          .
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          {status && (
            <div
              role="alert"
              className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
                status.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                  : status.type === 'info'
                    ? 'border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200'
                    : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{status.text}</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                aria-invalid={Boolean(errors.name)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                aria-invalid={Boolean(errors.email)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-sm font-semibold text-slate-900 dark:text-white">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              aria-invalid={Boolean(errors.subject)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            {errors.subject && <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>}
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-900 dark:text-white">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              aria-invalid={Boolean(errors.message)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            <Mail className="h-4 w-4" /> {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </>
  );
};

export const PrivacyPolicyPage: React.FC = () => (
  <>
    <SeoHead
      title="Privacy Policy | SEO Tools Base"
      description="Privacy Policy for SEO Tools Base explaining client-side processing, local theme preferences, and URL audit handling."
      canonicalPath="/privacy-policy"
    />
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Privacy Policy</h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <p>Effective Date: December 9, 2026</p>
        <p>
          SEO Tools Base is designed to operate without user accounts or persistent tracking. Text,
          HTML, and metadata entered into our client-side tools are processed locally in your web
          browser.
        </p>
        <h2 className="pt-2 text-lg font-bold text-slate-900 dark:text-white">
          Live URL Audits
        </h2>
        <p>
          When you use Live URL Mode in the Website SEO Audit Checker, the target URL is sent to
          our Cloudflare Worker solely to fetch the page’s HTML and return it to your browser for
          analysis.
        </p>
        <h2 className="pt-2 text-lg font-bold text-slate-900 dark:text-white">
          Local Storage
        </h2>
        <p>
          We store only your light/dark theme preference in your browser’s localStorage.
        </p>
      </div>
    </div>
  </>
);

export const TermsPage: React.FC = () => (
  <>
    <SeoHead
      title="Terms and Conditions | SEO Tools Base"
      description="Terms and conditions for using SEO Tools Base utilities and educational content."
      canonicalPath="/terms"
    />
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms and Conditions' }]} />
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Terms and Conditions</h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <p>
          By accessing SEO Tools Base, you agree to use our utilities lawfully and responsibly. You
          may only audit URLs you own or have authorization to inspect, and you must not attempt to
          abuse or overload our URL-fetching worker.
        </p>
        <p>
          All tools and educational materials are provided on an "as is" basis without warranties
          of any kind.
        </p>
      </div>
    </div>
  </>
);

export const DisclaimerPage: React.FC = () => (
  <>
    <SeoHead
      title="Disclaimer | SEO Tools Base"
      description="SEO Tools Base disclaimer regarding search engine ranking guarantees, SERP previews, and rich-result eligibility."
      canonicalPath="/disclaimer"
    />
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Disclaimer' }]} />
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Disclaimer</h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <p>
          SEO Tools Base is not affiliated with Google, Microsoft Bing, or any other search engine
          provider. Search engine algorithms, snippet truncation widths, and rich-result eligibility
          criteria change over time.
        </p>
        <p>
          Our SERP previews, pixel-width calculations, and SEO audit scores are diagnostic
          simulations and estimates—they do not guarantee search rankings or indexing outcomes.
        </p>
      </div>
    </div>
  </>
);

export const HtmlSitemapPage: React.FC = () => {
  const guides = getArticlesByKind('guide');
  const posts = getArticlesByKind('blog');

  return (
    <>
      <SeoHead
        title="HTML Sitemap | SEO Tools Base"
        description="Complete directory of all SEO tools, guides, blog articles, and informational pages on SEO Tools Base."
        canonicalPath="/sitemap"
      />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'HTML Sitemap' }]} />
        <h1 className="fluid-page-title font-bold text-slate-900 dark:text-white">HTML Sitemap</h1>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">SEO Tools (10)</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {SEO_TOOLS.map((t) => (
                <li key={t.id}>
                  <Link to={t.route} className="text-blue-600 hover:underline dark:text-blue-400">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Main &amp; Legal Pages</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                ['Home', '/'],
                ['All Tools', '/tools'],
                ['SEO Guides', '/seo-guides'],
                ['Blog', '/blog'],
                ['About Us', '/about'],
                ['Contact Us', '/contact'],
                ['Privacy Policy', '/privacy-policy'],
                ['Terms & Conditions', '/terms'],
                ['Disclaimer', '/disclaimer'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-blue-600 hover:underline dark:text-blue-400">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              SEO Guides ({guides.length})
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link
                    to={`/seo-guides/${g.slug}`}
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Blog Articles ({posts.length})
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/blog/${p.slug}`}
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export const NotFoundPage: React.FC = () => (
  <>
    <SeoHead
      title="404 Page Not Found | SEO Tools Base"
      description="The requested page could not be found."
      canonicalPath="/404"
      noindex
    />
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <div className="text-5xl font-extrabold text-blue-600 dark:text-blue-400">404</div>
      <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Page Not Found</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        The URL you requested does not exist or may have moved.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          to="/"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Back to Home
        </Link>
        <Link
          to="/tools"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
        >
          All SEO Tools
        </Link>
      </div>
    </div>
  </>
);
