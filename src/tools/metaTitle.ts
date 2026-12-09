import { estimateTextPixelWidth } from '../utils/seoHelpers';

export interface MetaTitleAnalysis {
  originalTitle: string;
  charCount: number;
  pixelWidth: number;
  keywordPresent: boolean;
  keywordAtStart: boolean;
  status: 'empty' | 'short' | 'optimal' | 'long';
  warnings: string[];
  recommendations: string[];
  suggestions: string[];
}

export function analyzeMetaTitle(
  title: string,
  targetKeyword = '',
  brandName = ''
): MetaTitleAnalysis {
  const trimmed = title.trim();
  const charCount = trimmed.length;
  const pixelWidth = estimateTextPixelWidth(trimmed, 20);
  const kw = targetKeyword.trim();
  const lowerTitle = trimmed.toLowerCase();
  const lowerKw = kw.toLowerCase();

  const keywordPresent = kw.length > 0 ? lowerTitle.includes(lowerKw) : false;
  const keywordAtStart = kw.length > 0 ? lowerTitle.startsWith(lowerKw) : false;

  const warnings: string[] = [];
  const recommendations: string[] = [];

  let status: MetaTitleAnalysis['status'] = 'optimal';

  if (charCount === 0) {
    status = 'empty';
    warnings.push('Title tag is empty. Search engines need a descriptive title to understand and display the page.');
    recommendations.push('Write a concise, unique title between 50 and 60 characters.');
  } else if (charCount < 30 || pixelWidth < 250) {
    status = 'short';
    warnings.push(`Title is relatively short (${charCount} characters, ~${pixelWidth}px). You may be missing descriptive context.`);
    recommendations.push('Consider expanding the title with a primary topic, benefit, or brand name (aiming for ~50–60 characters).');
  } else if (charCount > 60 || pixelWidth > 580) {
    status = 'long';
    warnings.push(
      `Title may be truncated on some desktop SERPs (${charCount} characters, ~${pixelWidth}px vs. ~580–600px typical display limit).`
    );
    recommendations.push('Trim unnecessary filler words and place the most important topic near the beginning.');
  } else {
    recommendations.push('Title length and estimated pixel width fall within typical desktop and mobile display ranges.');
  }

  if (kw) {
    if (!keywordPresent) {
      warnings.push(`Target keyword "${kw}" was not found in the title.`);
      recommendations.push(`Include "${kw}" naturally in the title, ideally near the front.`);
    } else if (!keywordAtStart) {
      recommendations.push(`Target keyword "${kw}" is present. Placing it closer to the start can improve scannability.`);
    }
  }

  // Generate practical alternatives based on supplied inputs
  const baseTopic = trimmed || kw || 'Your Page Topic';
  const topicForTemplates = kw && !trimmed ? kw : baseTopic.replace(/\s*[|\-–—].*$/, '').trim() || baseTopic;
  const brandSuffix = brandName.trim() ? ` | ${brandName.trim()}` : '';
  const year = new Date().getFullYear();

  const rawSuggestions = [
    `${topicForTemplates}: Complete Guide & Best Practices${brandSuffix}`,
    `How to Use ${topicForTemplates} Effectively (${year})${brandSuffix}`,
    `${topicForTemplates} — Practical Tips & Examples${brandSuffix}`,
    kw
      ? `${kw}: ${topicForTemplates}${brandSuffix}`
      : `What Is ${topicForTemplates}? Key Facts Explained${brandSuffix}`,
  ];

  const suggestions = Array.from(new Set(rawSuggestions.map((s) => s.trim()))).filter(Boolean);

  return {
    originalTitle: trimmed,
    charCount,
    pixelWidth,
    keywordPresent,
    keywordAtStart,
    status,
    warnings,
    recommendations,
    suggestions,
  };
}
