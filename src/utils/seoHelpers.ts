import { z } from 'zod';

export const httpUrlSchema = z
  .string()
  .trim()
  .refine((val) => {
    try {
      const parsed = new URL(val);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }, 'Please enter a valid http:// or https:// URL.');

export function isValidHttpUrl(value: string): boolean {
  return httpUrlSchema.safeParse(value).success;
}

/**
 * Escapes HTML special characters for safe HTML attribute/text generation.
 */
export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Estimates rendered pixel width for Google SERP titles (approx. 20px Arial/Roboto)
 * or descriptions (approx. 14px Arial/Roboto).
 * Uses character-width heuristics calibrated for proportional Latin fonts,
 * with Canvas 2D measurement when available in the browser.
 */
export function estimateTextPixelWidth(text: string, fontSizePx: 20 | 14): number {
  if (!text) return 0;

  if (typeof document !== 'undefined') {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.font = `${fontSizePx}px Arial, sans-serif`;
        const measured = ctx.measureText(text).width;
        if (measured > 0) {
          return Math.round(measured);
        }
      }
    } catch {
      // Fallback to deterministic character width table in SSR/jsdom
    }
  }

  const scale = fontSizePx / 20;
  let total = 0;
  for (const ch of text) {
    if ('ilIjtf.,:;!\'| '.includes(ch)) {
      total += 5.2;
    } else if ('mwMW@%'.includes(ch)) {
      total += 16.5;
    } else if (ch >= 'A' && ch <= 'Z') {
      total += 12.8;
    } else if (ch >= '0' && ch <= '9') {
      total += 11.1;
    } else {
      total += 10.4;
    }
  }
  return Math.round(total * scale);
}

export const ENGLISH_STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'been', 'but', 'by', 'can', 'could',
  'did', 'do', 'does', 'doing', 'done', 'for', 'from', 'had', 'has', 'have', 'having',
  'he', 'her', 'here', 'hers', 'him', 'his', 'how', 'i', 'if', 'in', 'into', 'is', 'it',
  'its', 'just', 'may', 'me', 'might', 'more', 'most', 'my', 'no', 'nor', 'not', 'of',
  'on', 'only', 'or', 'other', 'our', 'out', 'over', 's', 'same', 'she', 'should', 'so',
  'some', 'such', 't', 'than', 'that', 'the', 'their', 'them', 'then', 'there', 'these',
  'they', 'this', 'those', 'through', 'to', 'too', 'under', 'up', 'very', 'was', 'we',
  'were', 'what', 'when', 'where', 'which', 'while', 'who', 'whom', 'why', 'will', 'with',
  'would', 'you', 'your', 'yours',
]);

/**
 * Tokenizes text into normalized lowercase words, stripping punctuation consistently.
 */
export function tokenizeWords(text: string): string[] {
  if (!text.trim()) return [];
  const matches = text.toLowerCase().match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu);
  return matches ? matches.map((w) => w.replace(/^['’-]+|['’-]+$/g, '')).filter(Boolean) : [];
}
