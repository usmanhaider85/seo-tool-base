import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { ThemeProvider } from './context/ThemeContext';
import { AllToolsPage } from './pages/AllToolsPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ArticleListPage } from './pages/ArticleListPage';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  HtmlSitemapPage,
  NotFoundPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/StaticPages';

const MetaTitleCheckerPage = lazy(() =>
  import('./pages/tools/MetaTitleCheckerPage').then((m) => ({ default: m.MetaTitleCheckerPage }))
);
const MetaDescriptionCheckerPage = lazy(() =>
  import('./pages/tools/MetaDescriptionCheckerPage').then((m) => ({
    default: m.MetaDescriptionCheckerPage,
  }))
);
const KeywordDensityCheckerPage = lazy(() =>
  import('./pages/tools/KeywordDensityCheckerPage').then((m) => ({
    default: m.KeywordDensityCheckerPage,
  }))
);
const SeoWordCounterPage = lazy(() =>
  import('./pages/tools/SeoWordCounterPage').then((m) => ({ default: m.SeoWordCounterPage }))
);
const SerpPreviewToolPage = lazy(() =>
  import('./pages/tools/SerpPreviewToolPage').then((m) => ({ default: m.SerpPreviewToolPage }))
);
const RobotsTxtGeneratorPage = lazy(() =>
  import('./pages/tools/RobotsTxtGeneratorPage').then((m) => ({
    default: m.RobotsTxtGeneratorPage,
  }))
);
const XmlSitemapGeneratorPage = lazy(() =>
  import('./pages/tools/XmlSitemapGeneratorPage').then((m) => ({
    default: m.XmlSitemapGeneratorPage,
  }))
);
const SchemaMarkupGeneratorPage = lazy(() =>
  import('./pages/tools/SchemaMarkupGeneratorPage').then((m) => ({
    default: m.SchemaMarkupGeneratorPage,
  }))
);
const OpenGraphGeneratorPage = lazy(() =>
  import('./pages/tools/OpenGraphGeneratorPage').then((m) => ({
    default: m.OpenGraphGeneratorPage,
  }))
);
const SeoAuditCheckerPage = lazy(() =>
  import('./pages/tools/SeoAuditCheckerPage').then((m) => ({ default: m.SeoAuditCheckerPage }))
);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const PageLoader: React.FC = () => (
  <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-slate-500">
    Loading SEO tool...
  </div>
);

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
          <Header />
          <main className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/tools" element={<AllToolsPage />} />

                {/* 10 SEO Tools */}
                <Route path="/meta-title-checker" element={<MetaTitleCheckerPage />} />
                <Route path="/meta-description-checker" element={<MetaDescriptionCheckerPage />} />
                <Route path="/keyword-density-checker" element={<KeywordDensityCheckerPage />} />
                <Route path="/seo-word-counter" element={<SeoWordCounterPage />} />
                <Route path="/serp-preview-tool" element={<SerpPreviewToolPage />} />
                <Route path="/robots-txt-generator" element={<RobotsTxtGeneratorPage />} />
                <Route path="/xml-sitemap-generator" element={<XmlSitemapGeneratorPage />} />
                <Route path="/schema-markup-generator" element={<SchemaMarkupGeneratorPage />} />
                <Route path="/open-graph-generator" element={<OpenGraphGeneratorPage />} />
                <Route path="/seo-audit-checker" element={<SeoAuditCheckerPage />} />

                {/* Blog & SEO Guides */}
                <Route path="/blog" element={<ArticleListPage kind="blog" />} />
                <Route path="/blog/:slug" element={<ArticleDetailPage expectedKind="blog" />} />
                <Route path="/seo-guides" element={<ArticleListPage kind="guide" />} />
                <Route path="/seo-guides/:slug" element={<ArticleDetailPage expectedKind="guide" />} />

                {/* Informational & Legal Pages */}
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/disclaimer" element={<DisclaimerPage />} />
                <Route path="/sitemap" element={<HtmlSitemapPage />} />
                <Route path="/404" element={<NotFoundPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
