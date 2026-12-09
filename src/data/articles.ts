import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';
import type { SeoArticle } from '../types/seo';

export const SEO_ARTICLES: SeoArticle[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export function getArticlesByKind(kind: 'blog' | 'guide'): SeoArticle[] {
  return SEO_ARTICLES.filter((a) => a.kind === kind);
}

export function getArticleBySlug(slug: string): SeoArticle | undefined {
  return SEO_ARTICLES.find((a) => a.slug === slug);
}
