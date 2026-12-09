# API Documentation — Cloudflare Worker URL Audit Endpoint

## Endpoint

`GET https://<your-worker-subdomain>.workers.dev/?url=<encoded-target-url>`

## Query Parameters

| Parameter | Required | Description |
| --- | --- | --- |
| `url` | Yes | Target `http://` or `https://` URL to fetch and return as HTML. |

## Security Controls (`worker/src/index.js`)

1. **Protocol Allowlist**: Only `http:` and `https:` are permitted; embedded credentials (`user:pass@`) are rejected.
2. **Private Network & SSRF Blocking**: Blocks `localhost`, `.localhost`, `.local`, `.internal`, private/loopback/link-local/CGNAT IPv4 ranges, and IPv6 loopback/ULA/link-local/mapped addresses.
3. **DNS Resolution Validation**: Queries Cloudflare DNS-over-HTTPS (`cloudflare-dns.com/dns-query`) to verify resolved `A` records are not private/reserved IPs.
4. **Redirect Validation**: Uses `redirect: 'manual'` (up to 5 hops) and re-validates every redirect target before following.
5. **Resource Limits**: 8-second `AbortController` timeout, 2 MB maximum response size, `text/html` / `application/xhtml+xml` content-type enforcement.
6. **Rate Limiting**: Per-IP sliding window (20 requests per 60 seconds per isolate).

## Responses

### `200 OK`
```json
{
  "status": 200,
  "redirected": false,
  "finalUrl": "https://example.com/",
  "html": "<!doctype html>..."
}
```

### `400 Bad Request` / `405` / `429`
```json
{
  "error": "Access to localhost or private network addresses is blocked."
}
```
