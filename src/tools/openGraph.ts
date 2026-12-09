import { escapeHtml, isValidHttpUrl } from '../utils/seoHelpers';

export interface OpenGraphInput {
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  imageWidth?: string;
  imageHeight?: string;
  type: 'website' | 'article' | 'product' | 'profile';
  siteName: string;
  locale: string;
  twitterCard: 'summary_large_image' | 'summary';
  twitterSite?: string;
}

export interface OpenGraphTagRow {
  protocol: 'Open Graph' | 'X (Twitter)';
  attribute: string;
  content: string;
  html: string;
}

export interface OpenGraphResult {
  tags: OpenGraphTagRow[];
  htmlOutput: string;
  warnings: string[];
}

export function generateOpenGraphTags(input: OpenGraphInput): OpenGraphResult {
  const warnings: string[] = [];
  const tags: OpenGraphTagRow[] = [];

  const addOg = (property: string, content: string) => {
    const val = content.trim();
    if (!val) return;
    tags.push({
      protocol: 'Open Graph',
      attribute: property,
      content: val,
      html: `<meta property="${escapeHtml(property)}" content="${escapeHtml(val)}" />`,
    });
  };

  const addTw = (name: string, content: string) => {
    const val = content.trim();
    if (!val) return;
    tags.push({
      protocol: 'X (Twitter)',
      attribute: name,
      content: val,
      html: `<meta name="${escapeHtml(name)}" content="${escapeHtml(val)}" />`,
    });
  };

  if (!input.title.trim()) warnings.push('og:title is empty.');
  if (!input.description.trim()) warnings.push('og:description is empty.');
  if (input.url.trim() && !isValidHttpUrl(input.url.trim())) {
    warnings.push('og:url should be a valid absolute http:// or https:// URL.');
  }
  if (input.imageUrl.trim() && !isValidHttpUrl(input.imageUrl.trim())) {
    warnings.push('og:image should be a valid absolute http:// or https:// URL.');
  }

  addOg('og:type', input.type);
  addOg('og:title', input.title);
  addOg('og:description', input.description);
  addOg('og:url', input.url);
  addOg('og:site_name', input.siteName);
  addOg('og:locale', input.locale || 'en_US');
  addOg('og:image', input.imageUrl);
  if (input.imageUrl.trim()) {
    addOg('og:image:width', input.imageWidth || '');
    addOg('og:image:height', input.imageHeight || '');
  }

  addTw('twitter:card', input.twitterCard);
  addTw('twitter:title', input.title);
  addTw('twitter:description', input.description);
  addTw('twitter:image', input.imageUrl);
  if (input.twitterSite?.trim()) {
    addTw('twitter:site', input.twitterSite);
  }

  return {
    tags,
    htmlOutput: tags.map((t) => t.html).join('\n'),
    warnings,
  };
}
