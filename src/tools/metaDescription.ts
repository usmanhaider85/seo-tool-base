import { escapeHtml, estimateTextPixelWidth, ENGLISH_STOP_WORDS, tokenizeWords } from '../utils/seoHelpers';

export interface MetaDescriptionAnalysis {
  originalDescription: string;
  charCount: number;
  pixelWidth: number;
  keywordPresent: boolean;
  duplicateWords: { word: string; count: number }[];
  status: 'empty' | 'short' | 'optimal' | 'long';
  warnings: string[];
  recommendations: string[];
  htmlMetaTag: string;
  suggestions: string[];
}

export function analyzeMetaDescription(
  description: string,
  targetKeyword = '',
  pageTopic = ''
): MetaDescriptionAnalysis {
  const trimmed = description.trim();
  const charCount = trimmed.length;
  const pixelWidth = estimateTextPixelWidth(trimmed, 14);
  const kw = targetKeyword.trim();
  const keywordPresent = kw.length > 0 ? trimmed.toLowerCase().includes(kw.toLowerCase()) : false;

  const warnings: string[] = [];
  const recommendations: string[] = [];
  let status: MetaDescriptionAnalysis['status'] = 'optimal';

  if (charCount === 0) {
    status = 'empty';
    warnings.push('Meta description is empty. Search engines may auto-generate a snippet from page text.');
    recommendations.push('Write a clear 140–160 character summary explaining what the user will find on this page.');
  } else if (charCount < 110 || pixelWidth < 600) {
    status = 'short';
    warnings.push(`Meta description is short (${charCount} characters, ~${pixelWidth}px).`);
    recommendations.push('Consider adding more context or a clear call to action (typical target is 140–160 characters).');
  } else if (charCount > 160 || pixelWidth > 920) {
    status = 'long';
    warnings.push(
      `Meta description may be truncated on desktop (~${pixelWidth}px vs. ~920px typical limit) or mobile (~680px).`
    );
    recommendations.push('Front-load key information within the first 120–155 characters.');
  } else {
    recommendations.push('Meta description length is well-balanced for typical desktop search snippets.');
  }

  if (kw && !keywordPresent) {
    warnings.push(`Target keyword "${kw}" is not present in the meta description.`);
    recommendations.push(`Include "${kw}" naturally so searchers see relevance (matching terms are often bolded).`);
  }

  // Detect repeated non-stop words (>= 3 occurrences)
  const words = tokenizeWords(trimmed);
  const counts = new Map<string, number>();
  for (const w of words) {
    if (w.length > 2 && !ENGLISH_STOP_WORDS.has(w)) {
      counts.set(w, (counts.get(w) ?? 0) + 1);
    }
  }
  const duplicateWords = Array.from(counts.entries())
    .filter(([, count]) => count >= 3)
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count);

  if (duplicateWords.length > 0) {
    warnings.push(
      `Repeated wording detected: ${duplicateWords.map((d) => `"${d.word}" (${d.count}x)`).join(', ')}.`
    );
    recommendations.push('Vary your phrasing to keep the description natural and informative.');
  }

  const htmlMetaTag = `<meta name="description" content="${escapeHtml(trimmed)}" />`;

  const subject = pageTopic.trim() || kw || 'this topic';
  const kwPhrase = kw ? `${kw} ` : '';
  const suggestions = [
    `Learn how ${subject} works with practical examples, step-by-step guidance, and actionable ${kwPhrase}tips you can apply today.`,
    `Explore ${subject} in detail. Understand key concepts, common mistakes to avoid, and proven strategies for better results.`,
    `Looking for clear answers on ${subject}? Read our complete guide covering essential ${kwPhrase}checklists and best practices.`,
  ];

  return {
    originalDescription: trimmed,
    charCount,
    pixelWidth,
    keywordPresent,
    duplicateWords,
    status,
    warnings,
    recommendations,
    htmlMetaTag,
    suggestions,
  };
}
