import { ENGLISH_STOP_WORDS, tokenizeWords } from '../utils/seoHelpers';

export interface HeadingNode {
  level: number;
  text: string;
}

export interface WordCounterAnalysis {
  wordCount: number;
  charWithSpaces: number;
  charWithoutSpaces: number;
  sentenceCount: number;
  paragraphCount: number;
  avgSentenceLength: number;
  readingTimeMinutes: number;
  speakingTimeMinutes: number;
  headings: HeadingNode[];
  topKeywords: { word: string; count: number; density: number }[];
  extractedText: string;
}

function stripHtmlTags(input: string): string {
  return input
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<\/(p|div|h[1-6]|li|br|tr)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"');
}

function extractHtmlHeadings(input: string): HeadingNode[] {
  const headings: HeadingNode[] = [];
  const regex = /<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(input)) !== null) {
    const level = Number(match[1]);
    const text = match[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (text) {
      headings.push({ level, text });
    }
  }
  return headings;
}

export function analyzeContent(rawInput: string): WordCounterAnalysis {
  const hasHtml = /<\/?[a-z][\s\S]*>/i.test(rawInput);
  const headings = hasHtml ? extractHtmlHeadings(rawInput) : [];
  const plainText = hasHtml ? stripHtmlTags(rawInput) : rawInput;
  const normalized = plainText.replace(/\r\n/g, '\n').trim();

  const charWithSpaces = normalized.length;
  const charWithoutSpaces = normalized.replace(/\s+/g, '').length;

  const words = tokenizeWords(normalized);
  const wordCount = words.length;

  const sentences = normalized
    ? normalized
        .split(/[.!?]+(?:\s+|$)/)
        .map((s) => s.trim())
        .filter((s) => s.length > 0 && tokenizeWords(s).length > 0)
    : [];
  const sentenceCount = sentences.length;

  const paragraphs = normalized
    ? normalized
        .split(/\n\s*\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];
  const paragraphCount = paragraphs.length;

  const avgSentenceLength =
    sentenceCount > 0 ? Number((wordCount / sentenceCount).toFixed(1)) : 0;

  // Standard averages: 200 WPM reading, 130 WPM speaking
  const readingTimeMinutes = wordCount > 0 ? Number((wordCount / 200).toFixed(1)) : 0;
  const speakingTimeMinutes = wordCount > 0 ? Number((wordCount / 130).toFixed(1)) : 0;

  const freq = new Map<string, number>();
  for (const w of words) {
    if (w.length > 2 && !ENGLISH_STOP_WORDS.has(w)) {
      freq.set(w, (freq.get(w) ?? 0) + 1);
    }
  }

  const topKeywords = Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 15)
    .map(([word, count]) => ({
      word,
      count,
      density: wordCount > 0 ? Number(((count / wordCount) * 100).toFixed(2)) : 0,
    }));

  return {
    wordCount,
    charWithSpaces,
    charWithoutSpaces,
    sentenceCount,
    paragraphCount,
    avgSentenceLength,
    readingTimeMinutes,
    speakingTimeMinutes,
    headings,
    topKeywords,
    extractedText: normalized,
  };
}
