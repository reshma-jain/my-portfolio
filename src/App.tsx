import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { getPageMetadata } from './content/metadata';
import { SiteLayout } from './components/SiteShell';
import {
  AboutPage,
  ContactPage,
  ExperiencePage,
  HomePage,
  NotFoundPage,
  ProjectDetailPage,
  ProjectsPage,
  ResumePage,
  SkillsPage,
} from './pages/Pages';

function SeoMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = getPageMetadata(pathname);
    document.title = metadata.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = metadata.description;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const route = metadata.path === '/' ? '' : `${metadata.path.replace(/^\/+|\/+$/g, '')}/`;
    const canonicalUrl = `${import.meta.env.VITE_SITE_URL}${import.meta.env.BASE_URL}${route}`;
    if (canonical) canonical.href = canonicalUrl;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogTitle) ogTitle.content = metadata.title;
    if (ogDescription) ogDescription.content = metadata.description;
    if (ogUrl) ogUrl.content = canonicalUrl;
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <SiteLayout>
      <SeoMetadata />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteLayout>
  );
}
