import { escapeHtml, estimateTextPixelWidth } from '../utils/seoHelpers';

export interface SerpPreviewResult {
  displayDomain: string;
  displayBreadcrumb: string;
  title: string;
  description: string;
  titleChars: number;
  titlePixelWidth: number;
  descriptionChars: number;
  descriptionPixelWidth: number;
  titleTruncatedDesktop: boolean;
  descriptionTruncatedDesktop: boolean;
  descriptionTruncatedMobile: boolean;
  warnings: string[];
  metaHtmlSnippet: string;
}

export function analyzeSerpSnippet(input: {
  url: string;
  title: string;
  description: string;
}): SerpPreviewResult {
  const rawUrl = input.url.trim() || 'https://example.com/seo-guide';
  let displayDomain = 'example.com';
  let displayBreadcrumb = 'https://example.com';

  try {
    const parsed = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    displayDomain = parsed.hostname;
    const segments = parsed.pathname.split('/').filter(Boolean);
    displayBreadcrumb =
      segments.length > 0
        ? `${parsed.protocol}//${parsed.hostname} › ${segments.join(' › ')}`
        : `${parsed.protocol}//${parsed.hostname}`;
  } catch {
    displayBreadcrumb = rawUrl;
  }

  const title = input.title.trim();
  const description = input.description.trim();

  const titleChars = title.length;
  const titlePixelWidth = estimateTextPixelWidth(title, 20);
  const descriptionChars = description.length;
  const descriptionPixelWidth = estimateTextPixelWidth(description, 14);

  const titleTruncatedDesktop = titlePixelWidth > 580 || titleChars > 60;
  const descriptionTruncatedDesktop = descriptionPixelWidth > 920 || descriptionChars > 160;
  const descriptionTruncatedMobile = descriptionPixelWidth > 680 || descriptionChars > 120;

  const warnings: string[] = [];
  if (!title) warnings.push('Page title is empty.');
  if (titleTruncatedDesktop) {
    warnings.push(`Title (~${titlePixelWidth}px / ${titleChars} chars) may truncate on desktop.`);
  }
  if (!description) warnings.push('Meta description is empty.');
  if (descriptionTruncatedDesktop) {
    warnings.push(
      `Description (~${descriptionPixelWidth}px / ${descriptionChars} chars) may truncate on desktop.`
    );
  } else if (descriptionTruncatedMobile) {
    warnings.push(
      `Description (~${descriptionPixelWidth}px / ${descriptionChars} chars) may truncate on narrower mobile viewports.`
    );
  }

  const metaHtmlSnippet = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  ].join('\n');

  return {
    displayDomain,
    displayBreadcrumb,
    title,
    description,
    titleChars,
    titlePixelWidth,
    descriptionChars,
    descriptionPixelWidth,
    titleTruncatedDesktop,
    descriptionTruncatedDesktop,
    descriptionTruncatedMobile,
    warnings,
    metaHtmlSnippet,
  };
}
