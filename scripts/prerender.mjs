import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const env = loadEnv('production', root, '');
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const basePath = env.VITE_BASE_PATH || (repository ? `/${repository}/` : '/');
const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
const siteUrl = (env.VITE_SITE_URL || 'https://reshma-jain.github.io').replace(/\/+$/, '');
process.env.NODE_ENV = 'production';
const { render, getPageMetadata, getStaticPaths, getProfile } = await import('../dist-server/entry-server.js');
const htmlTemplate = await readFile(path.join(root, 'dist/index.html'), 'utf8');

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function canonicalFor(pathname) {
  const suffix = pathname === '/' ? '' : `${pathname.replace(/^\/+|\/+$/g, '')}/`;
  return `${siteUrl}${normalizedBase}${suffix}`;
}

function makeHead(pathname, metadata) {
  const canonical = canonicalFor(pathname);
  const image = `${siteUrl}${normalizedBase}og-portfolio.svg`;
  const tags = [
    `<meta name="description" content="${escapeHtml(metadata.description)}">`,
    `<link rel="canonical" href="${escapeHtml(canonical)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${escapeHtml(metadata.title)}">`,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}">`,
    `<meta property="og:url" content="${escapeHtml(canonical)}">`,
    `<meta property="og:image" content="${escapeHtml(image)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(metadata.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(image)}">`,
  ];

  if (pathname === '/') {
    const profile = getProfile();
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.title,
      address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressCountry: 'IN' },
      sameAs: [profile.linkedin],
      url: canonical,
    };
    tags.push(`<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`);
  }
  return tags.join('\n    ');
}

const routes = getStaticPaths();
for (const pathname of routes) {
  const metadata = getPageMetadata(pathname);
  const body = render(pathname);
  let html = htmlTemplate.replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(metadata.title)}</title>`);
  html = html.replace('</head>', `    ${makeHead(pathname, metadata)}\n  </head>`);
  html = html.replace(/<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  if (!html.includes(`id="root">${body}</div>`)) {
    throw new Error(`Could not inject rendered HTML for route ${pathname}.`);
  }
  const routeDirectory = pathname === '/' ? path.join(root, 'dist') : path.join(root, 'dist', pathname.replace(/^\/+/, ''));
  await mkdir(routeDirectory, { recursive: true });
  await writeFile(path.join(routeDirectory, 'index.html'), html);
  console.log(`Prerendered ${pathname}`);
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((pathname) => `  <url><loc>${escapeHtml(canonicalFor(pathname))}</loc></url>`),
  '</urlset>',
  '',
].join('\n');
await writeFile(path.join(root, 'dist/sitemap.xml'), sitemap);
await writeFile(path.join(root, 'dist/robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}${normalizedBase}sitemap.xml\n`);
console.log(`Generated sitemap for ${routes.length} static routes.`);
