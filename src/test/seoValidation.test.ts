/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SEO_ARTICLES } from '../data/articles';
import { SEO_TOOLS } from '../data/tools';
import { TOOL_SEO_CONTENT } from '../data/toolSeoContent';

describe('SEO Metadata, Sitemap & Internal Link Validation', () => {
  it('all 10 tools have unique SEO titles, unique meta descriptions, and valid related guide links', () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const validArticlePaths = new Set(
      SEO_ARTICLES.map((a) => `/${a.kind === 'guide' ? 'seo-guides' : 'blog'}/${a.slug}`)
    );

    for (const tool of SEO_TOOLS) {
      const seo = TOOL_SEO_CONTENT[tool.id];
      expect(seo).toBeDefined();
      expect(seo.seoTitle.length).toBeGreaterThan(20);
      expect(seo.seoDescription.length).toBeGreaterThan(60);
      expect(titles.has(seo.seoTitle)).toBe(false);
      expect(descriptions.has(seo.seoDescription)).toBe(false);
      titles.add(seo.seoTitle);
      descriptions.add(seo.seoDescription);

      for (const guide of seo.relatedGuidePaths) {
        expect(validArticlePaths.has(guide.to)).toBe(true);
      }
    }
  });

  it('all 15 articles have unique titles, descriptions, and valid internal tool/article links', () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const toolRoutes = new Set(SEO_TOOLS.map((t) => t.route));
    const articleSlugs = new Set(SEO_ARTICLES.map((a) => a.slug));

    expect(SEO_ARTICLES.length).toBeGreaterThanOrEqual(15);

    for (const art of SEO_ARTICLES) {
      expect(titles.has(art.title)).toBe(false);
      expect(descriptions.has(art.metaDescription)).toBe(false);
      titles.add(art.title);
      descriptions.add(art.metaDescription);

      for (const route of art.relatedToolRoutes) {
        expect(toolRoutes.has(route)).toBe(true);
      }
      for (const rel of art.relatedSlugs) {
        expect(articleSlugs.has(rel)).toBe(true);
      }
    }
  });

  it('public/sitemap.xml includes all canonical tool and article URLs and excludes /404', () => {
    const sitemap = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf-8');
    expect(sitemap).not.toContain('/404');

    for (const tool of SEO_TOOLS) {
      expect(sitemap).toContain(`https://seotoolsbase.com${tool.route}</loc>`);
    }
    for (const art of SEO_ARTICLES) {
      const path = `/${art.kind === 'guide' ? 'seo-guides' : 'blog'}/${art.slug}`;
      expect(sitemap).toContain(`https://seotoolsbase.com${path}</loc>`);
    }
  });

  it('public/robots.txt permits crawling and declares the canonical sitemap', () => {
    const robots = readFileSync(resolve(process.cwd(), 'public/robots.txt'), 'utf-8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Sitemap: https://seotoolsbase.com/sitemap.xml');
  });
});
