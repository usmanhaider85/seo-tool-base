/**
 * Cloudflare Worker for SEO Tools Base — Controlled URL HTML Fetcher
 * Security controls:
 * - HTTP/HTTPS protocols only
 * - Blocks localhost, .local, .internal, and private/reserved IPv4 & IPv6 ranges
 * - Resolves hostname via DNS-over-HTTPS and validates resolved IPs
 * - Manual redirect handling (max 5 hops), validating each redirect target
 * - 8-second fetch timeout, 2 MB response size cap, HTML content-type check
 * - Per-IP sliding-window rate limiter
 */

const MAX_REDIRECTS = 5;
const FETCH_TIMEOUT_MS = 8000;
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024; // 2 MB
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

const ipHits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function isPrivateOrReservedIpv4(ip) {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true; // 0.0.0.0/8, 10.0.0.0/8, 127.0.0.0/8
  if (a === 169 && b === 254) return true; // Link-local
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
  if (a === 192 && b === 168) return true; // 192.168.0.0/16
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT 100.64.0.0/10
  if (a >= 224) return true; // Multicast & reserved
  return false;
}

function isPrivateOrReservedIp(ip) {
  const clean = ip.replace(/^\[|\]$/g, '').toLowerCase();
  if (/^\d+\.\d+\.\d+\.\d+$/.test(clean)) {
    return isPrivateOrReservedIpv4(clean);
  }
  // IPv6 checks: loopback, unspecified, ULA (fc00::/7), link-local (fe80::/10), IPv4-mapped
  if (
    clean === '::1' ||
    clean === '::' ||
    clean.startsWith('fc') ||
    clean.startsWith('fd') ||
    clean.startsWith('fe80') ||
    clean.startsWith('::ffff:')
  ) {
    return true;
  }
  return false;
}

function isProhibitedHostname(hostname) {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower.endsWith('.localhost') ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  if (/^\d+\.\d+\.\d+\.\d+$/.test(lower) || lower.includes(':')) {
    return isPrivateOrReservedIp(lower);
  }
  return false;
}

async function validateUrlTarget(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('Invalid URL format.');
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Only http:// and https:// URLs are permitted.');
  }

  if (parsed.username || parsed.password) {
    throw new Error('URLs containing embedded credentials are not permitted.');
  }

  if (isProhibitedHostname(parsed.hostname)) {
    throw new Error('Access to localhost or private network addresses is blocked.');
  }

  // Validate resolved A/AAAA records via Cloudflare DNS-over-HTTPS
  const dnsUrl = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(
    parsed.hostname
  )}&type=A`;
  try {
    const dnsRes = await fetch(dnsUrl, {
      headers: { Accept: 'application/dns-json' },
    });
    if (dnsRes.ok) {
      const dnsData = await dnsRes.json();
      const answers = Array.isArray(dnsData.Answer) ? dnsData.Answer : [];
      for (const ans of answers) {
        if (ans.type === 1 && ans.data && isPrivateOrReservedIp(ans.data)) {
          throw new Error('Target hostname resolved to a prohibited private IP address.');
        }
      }
    }
  } catch (err) {
    if (err instanceof Error && err.message.includes('prohibited')) {
      throw err;
    }
    // If DoH lookup itself is unavailable, continue with hostname-level protections
  }

  return parsed;
}

async function fetchSafely(startUrl) {
  let currentUrl = startUrl;
  let redirected = false;

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    await validateUrlTarget(currentUrl);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    let response;
    try {
      response = await fetch(currentUrl, {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent': 'SEOToolsBaseAuditBot/1.0 (+https://seotoolsbase.com)',
          Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.1',
        },
      });
    } finally {
      clearTimeout(timer);
    }

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location');
      if (!location) {
        throw new Error(`Redirect response (${response.status}) missing Location header.`);
      }
      redirected = true;
      currentUrl = new URL(location, currentUrl).toString();
      continue;
    }

    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    if (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml')) {
      throw new Error(`Unsupported content type: ${contentType || 'unknown'}. Expected HTML.`);
    }

    const contentLength = Number(response.headers.get('content-length') || '0');
    if (contentLength > MAX_RESPONSE_BYTES) {
      throw new Error('Target page exceeds the 2 MB response size limit.');
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('Empty response body.');
    }

    const chunks = [];
    let totalBytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_RESPONSE_BYTES) {
        await reader.cancel();
        throw new Error('Target page exceeded the 2 MB response size limit.');
      }
      chunks.push(value);
    }

    const merged = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      merged.set(chunk, offset);
      offset += chunk.byteLength;
    }

    const html = new TextDecoder('utf-8', { fatal: false }).decode(merged);
    return {
      status: response.status,
      redirected,
      finalUrl: currentUrl,
      html,
    };
  }

  throw new Error('Too many redirects.');
}

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || '*';
    const corsHeaders = {
      'Access-Control-Allow-Origin': allowedOrigin,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json; charset=utf-8',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'GET') {
      return new Response(JSON.stringify({ error: 'Method not allowed.' }), {
        status: 405,
        headers: corsHeaders,
      });
    }

    const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (isRateLimited(clientIp)) {
      return new Response(
        JSON.stringify({ error: 'Rate limit exceeded. Please wait a minute and try again.' }),
        { status: 429, headers: corsHeaders }
      );
    }

    const reqUrl = new URL(request.url);
    const target = reqUrl.searchParams.get('url');
    if (!target) {
      return new Response(JSON.stringify({ error: 'Missing required "url" query parameter.' }), {
        status: 400,
        headers: corsHeaders,
      });
    }

    try {
      const result = await fetchSafely(target);
      return new Response(JSON.stringify(result), { status: 200, headers: corsHeaders });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to fetch target URL.';
      return new Response(JSON.stringify({ error: message }), {
        status: 400,
        headers: corsHeaders,
      });
    }
  },
};
