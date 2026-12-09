import { isValidHttpUrl } from '../utils/seoHelpers';

export interface RobotsRuleGroup {
  id: string;
  userAgent: string;
  allow: string[];
  disallow: string[];
  crawlDelay?: string;
}

export interface RobotsConfig {
  domain: string;
  groups: RobotsRuleGroup[];
  sitemaps: string[];
}

export interface RobotsValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export interface RobotsTestResult {
  allowed: boolean;
  matchedGroupUserAgent: string | null;
  matchedDirective: 'Allow' | 'Disallow' | 'Default Allow';
  matchedPattern: string | null;
  explanation: string;
}

function normalizePathRule(rule: string): string {
  const trimmed = rule.trim();
  if (!trimmed) return '';
  if (trimmed === '/' || trimmed.startsWith('/')) return trimmed;
  return `/${trimmed}`;
}

export function generateRobotsTxt(config: RobotsConfig): string {
  const lines: string[] = [];

  config.groups.forEach((group, idx) => {
    if (idx > 0) lines.push('');
    const ua = group.userAgent.trim() || '*';
    lines.push(`User-agent: ${ua}`);

    group.allow
      .map(normalizePathRule)
      .filter(Boolean)
      .forEach((path) => lines.push(`Allow: ${path}`));

    group.disallow
      .map(normalizePathRule)
      .filter(Boolean)
      .forEach((path) => lines.push(`Disallow: ${path}`));

    if (group.disallow.filter((d) => d.trim()).length === 0 && group.allow.filter((a) => a.trim()).length === 0) {
      lines.push('Disallow:');
    }

    if (group.crawlDelay && group.crawlDelay.trim() !== '') {
      lines.push(`Crawl-delay: ${group.crawlDelay.trim()}`);
    }
  });

  const validSitemaps = config.sitemaps.map((s) => s.trim()).filter(Boolean);
  if (validSitemaps.length > 0) {
    lines.push('');
    validSitemaps.forEach((sm) => lines.push(`Sitemap: ${sm}`));
  }

  return lines.join('\n');
}

export function validateRobotsTxt(config: RobotsConfig): RobotsValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (config.groups.length === 0) {
    errors.push('At least one User-agent rule group is required.');
  }

  config.groups.forEach((group, idx) => {
    const label = `Group ${idx + 1} (${group.userAgent || 'unnamed'})`;
    if (!group.userAgent.trim()) {
      errors.push(`${label}: User-agent cannot be empty.`);
    }

    if (group.crawlDelay && group.crawlDelay.trim() !== '') {
      const num = Number(group.crawlDelay);
      if (Number.isNaN(num) || num < 0) {
        errors.push(`${label}: Crawl-delay must be a non-negative number.`);
      } else {
        warnings.push(
          `${label}: Crawl-delay is ignored by Googlebot (Google uses Search Console / server load signals instead).`
        );
      }
    }

    [...group.allow, ...group.disallow].forEach((rule) => {
      const r = rule.trim();
      if (r && !r.startsWith('/')) {
        warnings.push(`${label}: Rule "${r}" should start with "/" for standard path matching.`);
      }
    });
  });

  config.sitemaps
    .map((s) => s.trim())
    .filter(Boolean)
    .forEach((sm) => {
      if (!isValidHttpUrl(sm)) {
        errors.push(`Sitemap URL "${sm}" must be a valid absolute http:// or https:// URL.`);
      }
    });

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

function patternToRegex(pattern: string): RegExp {
  const escaped = pattern
    .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
    .replace(/\*/g, '.*');
  const anchoredEnd = pattern.endsWith('$') ? escaped.slice(0, -2) + '$' : escaped;
  return new RegExp(`^${anchoredEnd}`);
}

export function testUrlAgainstRobots(
  config: RobotsConfig,
  testInput: string,
  targetUserAgent = 'Googlebot'
): RobotsTestResult {
  let path = testInput.trim() || '/';
  if (path.startsWith('http://') || path.startsWith('https://')) {
    try {
      const parsed = new URL(path);
      path = `${parsed.pathname}${parsed.search}`;
    } catch {
      // Keep as-is
    }
  }
  if (!path.startsWith('/')) path = `/${path}`;

  const uaLower = targetUserAgent.trim().toLowerCase() || '*';
  const exactGroup = config.groups.find(
    (g) => g.userAgent.trim().toLowerCase() === uaLower
  );
  const wildcardGroup = config.groups.find((g) => g.userAgent.trim() === '*');
  const activeGroup = exactGroup || wildcardGroup;

  if (!activeGroup) {
    return {
      allowed: true,
      matchedGroupUserAgent: null,
      matchedDirective: 'Default Allow',
      matchedPattern: null,
      explanation: `No rule group matched User-agent "${targetUserAgent}" or "*". Crawling is allowed by default.`,
    };
  }

  type Candidate = { directive: 'Allow' | 'Disallow'; pattern: string; length: number };
  const matches: Candidate[] = [];

  activeGroup.allow
    .map(normalizePathRule)
    .filter(Boolean)
    .forEach((pattern) => {
      if (patternToRegex(pattern).test(path)) {
        matches.push({ directive: 'Allow', pattern, length: pattern.length });
      }
    });

  activeGroup.disallow
    .map(normalizePathRule)
    .filter(Boolean)
    .forEach((pattern) => {
      if (patternToRegex(pattern).test(path)) {
        matches.push({ directive: 'Disallow', pattern, length: pattern.length });
      }
    });

  if (matches.length === 0) {
    return {
      allowed: true,
      matchedGroupUserAgent: activeGroup.userAgent,
      matchedDirective: 'Default Allow',
      matchedPattern: null,
      explanation: `Matched group "${activeGroup.userAgent}", but no Allow or Disallow pattern matched "${path}". Crawling is allowed by default.`,
    };
  }

  // RFC 9309: longest matching pattern wins; on equal length, Allow takes precedence
  matches.sort((a, b) => {
    if (b.length !== a.length) return b.length - a.length;
    return a.directive === 'Allow' ? -1 : 1;
  });

  const winner = matches[0];
  return {
    allowed: winner.directive === 'Allow',
    matchedGroupUserAgent: activeGroup.userAgent,
    matchedDirective: winner.directive,
    matchedPattern: winner.pattern,
    explanation: `Matched group "${activeGroup.userAgent}" using ${winner.directive}: ${winner.pattern} (longest matching rule for "${path}").`,
  };
}
