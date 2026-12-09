export const SITE_CONFIG = {
  name: 'SEO Tools Base',
  tagline: 'Free SEO Tools to Analyze, Optimize and Grow Your Website.',
  domain: 'https://seotoolsbase.com',
  email: 'contact@seotoolsbase.com',
  author: 'SEO Tools Base Editorial Team',
  // Set VITE_AUDIT_WORKER_URL in Cloudflare Pages / .env for live URL audits
  auditWorkerUrl: import.meta.env.VITE_AUDIT_WORKER_URL || '',
  // Optional: set VITE_CONTACT_ENDPOINT (e.g. Formspree / Web3Forms / Worker) to enable live form delivery
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  googleSiteVerification: import.meta.env.VITE_GSC_VERIFICATION || '',
};
