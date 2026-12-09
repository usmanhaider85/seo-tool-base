import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { ThemeProvider } from '../context/ThemeContext';
import { HomePage } from '../pages/HomePage';
import { ContactPage, NotFoundPage } from '../pages/StaticPages';
import { MetaTitleCheckerPage } from '../pages/tools/MetaTitleCheckerPage';
import { MetaDescriptionCheckerPage } from '../pages/tools/MetaDescriptionCheckerPage';
import { KeywordDensityCheckerPage } from '../pages/tools/KeywordDensityCheckerPage';
import { SeoWordCounterPage } from '../pages/tools/SeoWordCounterPage';
import { SerpPreviewToolPage } from '../pages/tools/SerpPreviewToolPage';
import { RobotsTxtGeneratorPage } from '../pages/tools/RobotsTxtGeneratorPage';
import { XmlSitemapGeneratorPage } from '../pages/tools/XmlSitemapGeneratorPage';
import { SchemaMarkupGeneratorPage } from '../pages/tools/SchemaMarkupGeneratorPage';
import { OpenGraphGeneratorPage } from '../pages/tools/OpenGraphGeneratorPage';
import { SeoAuditCheckerPage } from '../pages/tools/SeoAuditCheckerPage';

describe('UI Components & Pages', () => {
  it('HomePage search filters SEO tools dynamically', () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </ThemeProvider>
    );

    const searchInput = screen.getByLabelText('Search SEO tools');
    fireEvent.change(searchInput, { target: { value: 'sitemap' } });
    expect(screen.getByText(/Search Results \(2\)/i)).toBeTruthy();
    expect(screen.getAllByText(/XML Sitemap Generator/i).length).toBeGreaterThan(0);
  });

  it('Header mobile menu opens, closes on link click, and toggles theme', () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </ThemeProvider>
    );

    const toggleBtn = screen.getByLabelText('Toggle mobile navigation');
    expect(screen.queryByLabelText('Mobile Navigation')).toBeNull();
    fireEvent.click(toggleBtn);
    expect(screen.getByLabelText('Mobile Navigation')).toBeTruthy();

    const mobileNav = screen.getByLabelText('Mobile Navigation');
    const firstLink = mobileNav.querySelector('a')!;
    fireEvent.click(firstLink);
    expect(screen.queryByLabelText('Mobile Navigation')).toBeNull();

    const themeBtn = screen.getByLabelText(/Switch to (dark|light) mode/i);
    fireEvent.click(themeBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('ContactPage validates required fields and shows error messages', () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <ContactPage />
        </MemoryRouter>
      </ThemeProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(screen.getByText(/Please enter your name/i)).toBeTruthy();
    expect(screen.getByText(/Please enter a valid email address/i)).toBeTruthy();
  });

  it('NotFoundPage renders 404 heading', () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <NotFoundPage />
        </MemoryRouter>
      </ThemeProvider>
    );
    expect(screen.getByText('Page Not Found')).toBeTruthy();
  });

  it('All 10 SEO tool pages render without runtime errors', () => {
    const pages = [
      <MetaTitleCheckerPage />,
      <MetaDescriptionCheckerPage />,
      <KeywordDensityCheckerPage />,
      <SeoWordCounterPage />,
      <SerpPreviewToolPage />,
      <RobotsTxtGeneratorPage />,
      <XmlSitemapGeneratorPage />,
      <SchemaMarkupGeneratorPage />,
      <OpenGraphGeneratorPage />,
      <SeoAuditCheckerPage />,
    ];

    for (const page of pages) {
      const { unmount } = render(
        <ThemeProvider>
          <MemoryRouter>{page}</MemoryRouter>
        </ThemeProvider>
      );
      expect(document.querySelector('h1')).toBeTruthy();
      unmount();
    }
  });
});
