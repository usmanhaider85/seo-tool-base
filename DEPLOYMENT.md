# Deployment Guide — SEO Tools Base

## 1. Cloudflare Pages (Primary Frontend Deployment)

1. Push the repository to GitHub.
2. In the **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select your repository.
3. Configure build settings:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Add Environment Variables (under **Settings → Environment variables**) if applicable:
   - `VITE_AUDIT_WORKER_URL`: `https://seo-tools-base-audit-worker.<your-subdomain>.workers.dev`
   - `VITE_GSC_VERIFICATION`: `<optional-token>`
   - `VITE_CONTACT_ENDPOINT`: `<optional-form-endpoint>`
5. **SPA Routing**: `public/_redirects` contains `/* /index.html 200`, ensuring all routes (`/meta-title-checker`, `/blog/...`, etc.) work on direct navigation and refresh.
6. **Custom Domain & HTTPS**: Under **Custom domains**, add your domain (e.g., `seotoolsbase.com`). Cloudflare automatically provisions SSL/TLS certificates and enforces HTTPS.

## 2. Cloudflare Worker (Live URL Audit Endpoint)

1. Navigate to `worker/`:
   ```bash
   cd worker
   npx wrangler login
   ```
2. Set `ALLOWED_ORIGIN` in `worker/wrangler.toml` to your production domain (e.g., `https://seotoolsbase.com`).
3. Deploy the worker:
   ```bash
   npx wrangler deploy
   ```
4. Copy the deployed `*.workers.dev` URL into `VITE_AUDIT_WORKER_URL` in Cloudflare Pages and redeploy the frontend.

## 3. Alternative Frontend Hosting

### Netlify
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- `public/_redirects` (`/* /index.html 200`) is automatically honored by Netlify.

### Vercel
- **Framework Preset**: Vite
- **Build command**: `npm run build`
- **Output directory**: `dist`
- Add a `vercel.json` rewrite (`{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`) for SPA route refreshes.
