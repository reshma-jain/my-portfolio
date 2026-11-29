import { getAbout, getProfile, getProject, getProjects, getSkills } from './loadContent';

export interface PageMetadata {
  title: string;
  description: string;
  path: string;
}

const normalizePath = (path: string) => (path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`);

export function getPageMetadata(pathname: string): PageMetadata {
  const path = normalizePath(pathname);
  const profile = getProfile();

  if (path === '/') {
    return {
      title: `${profile.name} — ${profile.title}`,
      description: 'Lead UI/UX Engineer designing clear, considered experiences for complex enterprise products.',
      path,
    };
  }
  if (path === '/about') {
    const about = getAbout();
    return { title: `${about.title} — ${profile.name}`, description: about.description, path };
  }
  if (path === '/experience') {
    return {
      title: `Experience — ${profile.name}`,
      description: 'A career spanning enterprise UX, frontend engineering and team leadership.',
      path,
    };
  }
  if (path === '/projects') {
    return {
      title: `Selected work — ${profile.name}`,
      description: 'Selected enterprise banking, financial services and research product work.',
      path,
    };
  }
  if (path === '/skills') {
    const skills = getSkills();
    return { title: `${skills.title} — ${profile.name}`, description: skills.description, path };
  }
  if (path === '/contact') {
    return {
      title: `Contact — ${profile.name}`,
      description: `Get in touch with ${profile.name}, ${profile.title}, based in ${profile.location}.`,
      path,
    };
  }
  if (path === '/resume') {
    return {
      title: `Resume — ${profile.name}`,
      description: `${profile.name}'s experience, education and design and frontend capabilities.`,
      path,
    };
  }
  const match = path.match(/^\/projects\/([^/]+)$/);
  if (match) {
    const project = getProject(decodeURIComponent(match[1]));
    if (project) {
      return {
        title: `${project.title} — ${profile.name}`,
        description: project.description,
        path,
      };
    }
  }
  return {
    title: `Page not found — ${profile.name}`,
    description: 'The page you are looking for could not be found.',
    path,
  };
}

export function getStaticPaths(): string[] {
  return [
    '/',
    '/about',
    '/experience',
    '/projects',
    ...getProjects().map((project) => `/projects/${project.slug}`),
    '/skills',
    '/contact',
    '/resume',
  ];
}
