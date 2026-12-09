import React, { useMemo, useState } from 'react';
import { Copy, Download, RotateCcw } from 'lucide-react';
import { ToolLayout } from '../../components/common/ToolLayout';
import { ToastBanner, useToast } from '../../components/common/Toast';
import { SeoHead } from '../../components/seo/SeoHead';
import { SITE_CONFIG } from '../../config/site';
import { SEO_TOOLS } from '../../data/tools';
import { TOOL_SEO_CONTENT } from '../../data/toolSeoContent';
import { buildSchemaObject, type SchemaType, validateSchemaJson } from '../../tools/schemaMarkup';
import { exportToCsv } from '../../utils/csvExport';
import { copyToClipboard, downloadTextFile } from '../../utils/downloadFile';

const tool = SEO_TOOLS.find((t) => t.id === 'schema-markup-generator')!;

const SCHEMA_TYPES: SchemaType[] = [
  'Organization',
  'Article',
  'BlogPosting',
  'BreadcrumbList',
  'Product',
  'LocalBusiness',
  'WebSite',
];

const FIELD_DEFINITIONS: Record<
  SchemaType,
  { key: string; label: string; required?: boolean; placeholder?: string; multiline?: boolean }[]
> = {
  Organization: [
    { key: 'name', label: 'Organization Name', required: true, placeholder: 'Acme Corp' },
    { key: 'url', label: 'Website URL', required: true, placeholder: 'https://example.com' },
    { key: 'logo', label: 'Logo URL', placeholder: 'https://example.com/logo.png' },
    { key: 'contactEmail', label: 'Contact Email', placeholder: 'support@example.com' },
    { key: 'sameAs', label: 'Social Profile URLs (comma-separated)', placeholder: 'https://x.com/example, https://linkedin.com/company/example' },
  ],
  Article: [
    { key: 'headline', label: 'Headline', required: true, placeholder: 'How to Conduct an SEO Audit' },
    { key: 'description', label: 'Description', placeholder: 'Step-by-step guide to auditing your site.' },
    { key: 'datePublished', label: 'Date Published (YYYY-MM-DD)', required: true, placeholder: '2026-12-01' },
    { key: 'dateModified', label: 'Date Modified (YYYY-MM-DD)', placeholder: '2026-12-05' },
    { key: 'authorName', label: 'Author Name', placeholder: 'Editorial Team' },
    { key: 'publisherName', label: 'Publisher Name', placeholder: 'SEO Tools Base' },
    { key: 'image', label: 'Image URL', placeholder: 'https://example.com/cover.jpg' },
    { key: 'url', label: 'Article URL', placeholder: 'https://example.com/blog/seo-audit' },
  ],
  BlogPosting: [
    { key: 'headline', label: 'Headline', required: true, placeholder: 'Understanding XML Sitemaps' },
    { key: 'description', label: 'Description', placeholder: 'Learn how XML sitemaps help search crawlers.' },
    { key: 'datePublished', label: 'Date Published (YYYY-MM-DD)', required: true, placeholder: '2026-12-01' },
    { key: 'dateModified', label: 'Date Modified (YYYY-MM-DD)', placeholder: '2026-12-05' },
    { key: 'authorName', label: 'Author Name', placeholder: 'Editorial Team' },
    { key: 'publisherName', label: 'Publisher Name', placeholder: 'SEO Tools Base' },
    { key: 'image', label: 'Image URL', placeholder: 'https://example.com/post.jpg' },
    { key: 'url', label: 'Post URL', placeholder: 'https://example.com/blog/xml-sitemaps' },
  ],
  BreadcrumbList: [
    {
      key: 'items',
      label: 'Breadcrumb Items (Name | URL, one per line)',
      required: true,
      multiline: true,
      placeholder: 'Home | https://example.com/\nTools | https://example.com/tools\nSchema Generator | https://example.com/schema-markup-generator',
    },
  ],
  Product: [
    { key: 'name', label: 'Product Name', required: true, placeholder: 'Ergonomic Office Chair' },
    { key: 'description', label: 'Product Description', placeholder: 'Adjustable lumbar support chair.' },
    { key: 'brand', label: 'Brand Name', placeholder: 'WorkComfort' },
    { key: 'sku', label: 'SKU', placeholder: 'WC-1042' },
    { key: 'image', label: 'Product Image URL', placeholder: 'https://example.com/chair.jpg' },
    { key: 'price', label: 'Offer Price (numeric)', placeholder: '249.00' },
    { key: 'currency', label: 'Price Currency (ISO 4217)', placeholder: 'USD' },
    { key: 'url', label: 'Product URL', placeholder: 'https://example.com/products/chair' },
  ],
  LocalBusiness: [
    { key: 'name', label: 'Business Name', required: true, placeholder: 'Harbor Dental Clinic' },
    { key: 'url', label: 'Website URL', required: true, placeholder: 'https://example.com' },
    { key: 'telephone', label: 'Telephone', placeholder: '+1-555-0100' },
    { key: 'streetAddress', label: 'Street Address', placeholder: '120 Main St' },
    { key: 'addressLocality', label: 'City', placeholder: 'Seattle' },
    { key: 'addressRegion', label: 'State / Region', placeholder: 'WA' },
    { key: 'postalCode', label: 'Postal Code', placeholder: '98101' },
    { key: 'addressCountry', label: 'Country', placeholder: 'US' },
    { key: 'openingHours', label: 'Opening Hours', placeholder: 'Mo-Fr 09:00-17:00' },
  ],
  WebSite: [
    { key: 'name', label: 'Website Name', required: true, placeholder: 'SEO Tools Base' },
    { key: 'url', label: 'Website URL', required: true, placeholder: 'https://seotoolsbase.com' },
    { key: 'searchUrlTemplate', label: 'Site Search URL Template (optional)', placeholder: 'https://seotoolsbase.com/tools?q={search_term_string}' },
  ],
};

export const SchemaMarkupGeneratorPage: React.FC = () => {
  const [schemaType, setSchemaType] = useState<SchemaType>('Organization');
  const [fields, setFields] = useState<Record<string, string>>({
    name: 'SEO Tools Base',
    url: 'https://seotoolsbase.com',
    logo: 'https://seotoolsbase.com/favicon.svg',
  });
  const [customJson, setCustomJson] = useState<string | null>(null);
  const { toast, showToast, clearToast } = useToast();

  const generatedJson = useMemo(() => {
    const obj = buildSchemaObject(schemaType, fields);
    return JSON.stringify(obj, null, 2);
  }, [schemaType, fields]);

  const activeJson = customJson ?? generatedJson;
  const validation = useMemo(
    () => validateSchemaJson(activeJson, schemaType),
    [activeJson, schemaType]
  );

  const scriptWrapped = `<script type="application/ld+json">\n${activeJson}\n</script>`;

  const handleFieldChange = (key: string, value: string) => {
    setCustomJson(null);
    setFields((prev) => ({ ...prev, [key]: value }));
  };

  const handleCopy = async () => {
    if (!validation.jsonValid) {
      showToast('Fix JSON syntax errors before copying.', 'error');
      return;
    }
    const ok = await copyToClipboard(scriptWrapped);
    showToast(ok ? 'JSON-LD script copied.' : 'Copy failed.', ok ? 'success' : 'error');
  };

  const handleDownload = () => {
    if (!validation.jsonValid) {
      showToast('Fix JSON syntax errors before downloading.', 'error');
      return;
    }
    downloadTextFile(`${schemaType.toLowerCase()}-schema.json`, activeJson, 'application/json');
    showToast(`Downloaded ${schemaType.toLowerCase()}-schema.json.`);
  };

  const handleExportCsv = () => {
    const defs = FIELD_DEFINITIONS[schemaType];
    const rows = defs.map((d) => [
      schemaType,
      d.key,
      d.required ? 'Required' : 'Optional',
      fields[d.key] || '',
      validation.missingRequired.includes(d.key)
        ? 'Missing required property'
        : validation.missingRecommended.includes(d.key)
          ? 'Recommended property empty'
          : 'OK',
    ]);
    rows.push([
      schemaType,
      '_validation_summary',
      'Validation',
      validation.jsonValid ? 'Valid JSON' : 'Invalid JSON',
      validation.warnings.join(' | ') || 'No warnings',
    ]);
    const res = exportToCsv(
      `${schemaType.toLowerCase()}-schema-report.csv`,
      ['Schema Type', 'Property', 'Requirement', 'Value', 'Validation Finding'],
      rows
    );
    if (!res.ok) showToast(res.error || 'Export failed.', 'error');
    else showToast('Schema properties and validation findings exported to CSV.');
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
          'Valid JSON syntax and Schema.org vocabulary do not automatically guarantee Google rich results—rich result eligibility depends on Google’s content policies and crawl verification.',
          'Never add fabricated reviews, ratings, or misleading pricing to structured data.',
        ]}
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-6">
            <div>
              <label htmlFor="schema-type" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Schema.org Type
              </label>
              <select
                id="schema-type"
                value={schemaType}
                onChange={(e) => {
                  setSchemaType(e.target.value as SchemaType);
                  setFields({});
                  setCustomJson(null);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                {SCHEMA_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              {FIELD_DEFINITIONS[schemaType].map((def) => (
                <div key={def.key}>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {def.label} {def.required && <span className="text-rose-500">*</span>}
                  </label>
                  {def.multiline ? (
                    <textarea
                      rows={4}
                      value={fields[def.key] || ''}
                      onChange={(e) => handleFieldChange(def.key, e.target.value)}
                      placeholder={def.placeholder}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-2.5 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  ) : (
                    <input
                      type="text"
                      value={fields[def.key] || ''}
                      onChange={(e) => handleFieldChange(def.key, e.target.value)}
                      placeholder={def.placeholder}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setFields({});
                setCustomJson(null);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Fields
            </button>
          </div>

          <div className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-6">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                JSON-LD Output &amp; Validator
              </h2>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  validation.jsonValid
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                }`}
              >
                {validation.jsonValid ? 'Valid JSON Syntax' : 'Invalid JSON'}
              </span>
            </div>

            <textarea
              aria-label="Editable JSON-LD output"
              rows={13}
              value={activeJson}
              onChange={(e) => setCustomJson(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-emerald-300 outline-none dark:border-slate-800"
            />

            {validation.syntaxError && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                Syntax Error: {validation.syntaxError}
              </p>
            )}

            {validation.warnings.length > 0 && (
              <ul className="list-disc space-y-1 pl-5 text-xs text-amber-700 dark:text-amber-300">
                {validation.warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                <Copy className="h-3.5 w-3.5" /> Copy Script Tag
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                <Download className="h-3.5 w-3.5" /> Download JSON
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
              >
                <Download className="h-3.5 w-3.5" /> Export CSV
              </button>
            </div>
          </div>
        </div>
      </ToolLayout>
      <ToastBanner toast={toast} onClose={clearToast} />
    </>
  );
};
