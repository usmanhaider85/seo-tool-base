# Testing Report — SEO Tools Base

## Automated Test Suite (`npm test`)

Executed with **Vitest v5.1.2** (`jsdom` environment):

| Test File | Scope | Result |
| --- | --- | --- |
| `src/test/csvExport.test.ts` | RFC 4180 escaping, UTF-8 BOM, formula-injection protection, empty data handling | 4 / 4 passed |
| `src/test/toolsEngine.test.ts` | All 10 SEO tool calculation/validation engines | 10 / 10 passed |
| `src/test/appRoutes.test.tsx` | HomePage live tool search filtering, ContactPage Zod validation, NotFoundPage 404 | 3 / 3 passed |

**Total Automated Tests:** 17 passed, 0 failed.

## Production Build (`npm run build`)

- TypeScript compiler (`tsc -b`) and Vite production bundler (`vite build`): **Passed** (0 errors).
- Code-split chunks generated under `dist/assets/`.

## Known Limitations / Manual Verification Notes

- **Live URL Audit Mode**: Requires deploying `worker/` to Cloudflare Workers and setting `VITE_AUDIT_WORKER_URL`; Paste HTML Mode works offline in the browser with no worker.
- **Contact Form Delivery**: `/contact` validates inputs with Zod and displays an explicit notice if `VITE_CONTACT_ENDPOINT` is not configured.
- **Lighthouse Audit**: Not executed in this CLI-only environment; run Lighthouse in Chrome DevTools against the deployed Cloudflare Pages URL to record live Performance, Accessibility, Best Practices, and SEO scores.
