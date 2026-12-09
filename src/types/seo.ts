export type ToolCategory =
  | 'Meta & SERP'
  | 'Content & Keywords'
  | 'Crawling & Indexing'
  | 'Structured Data & Social'
  | 'Technical Audit';

export interface SeoToolMeta {
  id: string;
  name: string;
  shortName: string;
  route: string;
  category: ToolCategory;
  description: string;
  popular?: boolean;
  iconName:
    | 'Type'
    | 'AlignLeft'
    | 'Hash'
    | 'FileText'
    | 'Search'
    | 'Bot'
    | 'Network'
    | 'Code2'
    | 'Share2'
    | 'ShieldCheck';
  badge?: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleSection {
  heading: string;
  level: 2 | 3;
  paragraphs: string[];
  codeExample?: string;
  bullets?: string[];
}

export interface SeoArticle {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  kind: 'blog' | 'guide';
  publishedAt: string;
  updatedAt?: string;
  author: string;
  readingTimeMinutes: number;
  excerpt: string;
  introduction: string;
  sections: ArticleSection[];
  relatedToolRoutes: string[];
  relatedSlugs: string[];
  officialReferences: { label: string; url: string }[];
  faqs?: ArticleFaq[];
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}
