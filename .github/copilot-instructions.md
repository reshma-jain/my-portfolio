# Copilot instructions

## Architecture

- The site is React + TypeScript + Vite, styled with Tailwind CSS v4 and bespoke CSS design tokens.
- Portfolio data lives in `content/` Markdown files. `scripts/compile-content.mjs` parses YAML frontmatter with `gray-matter`, validates it and generates the ignored `src/generated/portfolio-content.json` consumed by `src/content/loadContent.ts`.
- React Router defines the UI routes. `src/entry-server.tsx` and `scripts/prerender.mjs` render each content-backed route into static HTML for GitHub Pages; preserve this build-time rendering path when adding routes.
- Keep project-specific copy and metadata in Markdown rather than duplicating it in page components. Add project pages by adding a Markdown file under `content/projects/`.
- The source DOCX in `reference/` is private working material and is ignored by Git. Never publish or commit it; the site content is summarized in the Markdown files.
- The downloadable resume is generated from the public Markdown content during development and builds. Keep the private source DOCX and its phone number out of the generated PDF.

## Commands

- `npm run dev` — compile content and start Vite.
- `npm run content:validate` — validate Markdown frontmatter and required content.
- `npm run typecheck` — validate content and run TypeScript project checks.
- `npm run build` — validate content, type-check, build client and server bundles, and prerender static routes into `dist/`.
- `docker compose up --build` — build and serve the production container at `http://localhost:8080`.

## Conventions

- Keep all claims grounded in the supplied resume; do not invent outcomes, clients, or confidential product details. Use abstract visuals for enterprise projects.
- Do not add a phone number or a downloadable resume unless an approved public copy is supplied.
- Keep routes represented in both `src/App.tsx` and the static route generator in `src/content/metadata.ts`; project routes are derived from Markdown slugs.
- Vite uses the GitHub repository name from `GITHUB_REPOSITORY` for Pages' project-site base path. `VITE_BASE_PATH` and `VITE_SITE_URL` can override deployment URLs.
