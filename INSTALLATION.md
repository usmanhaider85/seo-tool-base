# Installation Guide — SEO Tools Base

## Prerequisites

- Node.js 20+ (verified on Node v24.18.0)
- npm 10+ (verified on npm 11.16.0)
- Optional: Cloudflare `wrangler` CLI if deploying the URL Audit Worker

## Local Setup

1. Clone the repository and enter the project directory:
   ```bash
   git clone <your-repo-url>
   cd "seo site"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Run unit and component tests:
   ```bash
   npm test
   ```
5. Build for production:
   ```bash
   npm run build
   ```

## Optional Environment Variables

Create a `.env` file in the project root (do not commit secrets):

- `VITE_AUDIT_WORKER_URL`: URL of your deployed Cloudflare Worker for Live URL Mode in `/seo-audit-checker`.
- `VITE_CONTACT_ENDPOINT`: Optional form delivery endpoint (e.g., Formspree or custom Worker) for `/contact`.
- `VITE_GSC_VERIFICATION`: Optional Google Search Console verification token for `<meta name="google-site-verification" />`.
