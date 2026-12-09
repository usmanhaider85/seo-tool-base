import { ENGLISH_STOP_WORDS, tokenizeWords } from '../utils/seoHelpers';

export interface KeywordStat {
  phrase: string;
  count: number;
  density: number; // percentage 0..100
  ngram: 1 | 2 | 3;
}

export interface KeywordDensityResult {
  totalWords: number;
  uniqueWords: number;
  targetKeyword: string;
  targetCount: number;
  targetDensity: number;
  oneWord: KeywordStat[];
  twoWord: KeywordStat[];
  threeWord: KeywordStat[];
}

function buildNgrams(
  tokens: string[],
  n: 1 | 2 | 3,
  totalWords: number,
  excludeStopWords: boolean
): KeywordStat[] {
  if (tokens.length < n || totalWords === 0) return [];
  const map = new Map<string, number>();

  for (let i = 0; i <= tokens.length - n; i++) {
    const slice = tokens.slice(i, i + n);
    if (excludeStopWords) {
      if (n === 1 && ENGLISH_STOP_WORDS.has(slice[0])) continue;
      if (n > 1 && slice.every((w) => ENGLISH_STOP_WORDS.has(w))) continue;
    }
    const phrase = slice.join(' ');
    map.set(phrase, (map.get(phrase) ?? 0) + 1);
  }

  return Array.from(map.entries())
    .map(([phrase, count]) => ({
      phrase,
      count,
      density: Number(((count / totalWords) * 100).toFixed(2)),
      ngram: n,
    }))
    .sort((a, b) => b.count - a.count || a.phrase.localeCompare(b.phrase));
}

/**
 * Counts exact phrase occurrences across normalized token stream.
 * Phrase occurrences use an overlapping sliding window of k tokens,
 * and density = (occurrences / totalWords) * 100.
 */
export function analyzeKeywordDensity(
  text: string,
  options: { targetKeyword?: string; excludeStopWords?: boolean } = {}
): KeywordDensityResult {
  const { targetKeyword = '', excludeStopWords = true } = options;
  const tokens = tokenizeWords(text);
  const totalWords = tokens.length;
  const uniqueWords = new Set(tokens).size;

  const targetTokens = tokenizeWords(targetKeyword);
  const normalizedTarget = targetTokens.join(' ');
  let targetCount = 0;

  if (targetTokens.length > 0 && tokens.length >= targetTokens.length) {
    for (let i = 0; i <= tokens.length - targetTokens.length; i++) {
      let match = true;
      for (let j = 0; j < targetTokens.length; j++) {
        if (tokens[i + j] !== targetTokens[j]) {
          match = false;
          break;
        }
      }
      if (match) targetCount++;
    }
  }

  const targetDensity =
    totalWords > 0 ? Number(((targetCount / totalWords) * 100).toFixed(2)) : 0;

  return {
    totalWords,
    uniqueWords,
    targetKeyword: normalizedTarget,
    targetCount,
    targetDensity,
    oneWord: buildNgrams(tokens, 1, totalWords, excludeStopWords),
    twoWord: buildNgrams(tokens, 2, totalWords, excludeStopWords),
    threeWord: buildNgrams(tokens, 3, totalWords, excludeStopWords),
  };
}
