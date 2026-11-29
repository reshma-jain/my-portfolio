# Reshma Jain — Portfolio

A responsive, static portfolio for Lead UI/UX Engineer Reshma Jain. It presents enterprise product work, career experience and design and frontend capabilities using Markdown-managed content.

## Stack

React, TypeScript, Vite, Tailwind CSS v4, React Router, gray-matter, react-markdown, Docker, Nginx and GitHub Pages.

## Requirements

- Node.js 22+
- npm 10+
- Docker and Docker Compose (optional, for container-based preview)

## Local development

```sh
npm ci
npm run dev
```

Vite prints the local development URL after startup.

## Validation and production build

```sh
npm run content:validate
npm run typecheck
npm run build
npm run preview
```

The build produces a client bundle, prerenders the homepage, About, Experience, Projects, all project details, Skills, Contact and Resume pages as static HTML in `dist/`, and generates a public resume PDF from the Markdown content. No automated test runner is currently configured. `npm run content:validate` is the focused check for Markdown content and route inputs.

For a local build that mirrors the GitHub project-site subpath:

```sh
VITE_BASE_PATH=/my-portfolio/ npm run build
```

`VITE_BASE_PATH` overrides the base path. In GitHub Actions, the build automatically uses the repository name from `GITHUB_REPOSITORY`. `VITE_SITE_URL` can override the canonical site origin; the default is `https://reshma-jain.github.io`.

## Docker and Nginx

```sh
docker compose up --build
```

Visit [http://localhost:8080](http://localhost:8080). Stop the container with `docker compose down`; rebuild after changes with `docker compose up --build -d`. The multi-stage image builds the static site with Node and serves it from Nginx with route fallback, hashed-asset caching and security headers.

GitHub Pages publishes `dist/` directly; it does not run Docker or Nginx.

## Content management

Markdown files are the source of truth:

- `content/profile.md` — name, role, location, verified email and LinkedIn.
- `content/about.md` — About page copy.
- `content/skills.md` — skill categories and their items in YAML frontmatter.
- `content/experience/*.md` — roles, dates, domains, technologies and descriptions.
- `content/projects/*.md` — project metadata and case-study content.

The build parses frontmatter with `gray-matter` and validates required fields before compiling content for the React app. The generated JSON under `src/generated/` is ignored and recreated during build.

### Add a project

Create `content/projects/<filename>.md` with unique `slug` and `order` values, plus `title`, `company`, `role`, `description`, `category`, `visual`, `technologies` and `featured` fields. Write the case study in Markdown below the frontmatter. `visual` selects an abstract portfolio illustration variant; it is not a screenshot of the confidential product. The project automatically appears in the listing and gets a prerendered detail route.

### Update other content

Edit the relevant Markdown file to update the profile, biography, skills or experience. Experience entries are sorted by their `order` metadata. Validate the content with `npm run content:validate`.

### Images and resume

Place approved public images in `public/` and reference them with paths that honor Vite's base URL. Project artwork is currently CSS-based and abstract. The source resume under `reference/` is private, ignored by Git and excluded from the Docker context. `npm run dev` and `npm run build` generate `public/resume.pdf` from the portfolio Markdown; the generated PDF omits the private DOCX and phone number and is copied into the published site.

## GitHub Pages deployment

`.github/workflows/deploy.yml` builds and deploys on pushes to `main` and on manual workflow dispatch. It validates content and types, builds all static routes and publishes the `dist/` artifact through GitHub Pages' official actions.

For initial setup, enable GitHub Pages in repository settings and select **GitHub Actions** as the build and deployment source. The Vite base path is derived from the checked-out repository name, so project-page assets and router links work under `/<repository-name>/`. The default canonical origin is `https://reshma-jain.github.io`; set `VITE_SITE_URL` if the site uses a different domain.

If a route is added to `src/App.tsx`, add its path to `getStaticPaths()` in `src/content/metadata.ts` so it receives static HTML and route-specific metadata.

## Troubleshooting

- **Content validation fails:** check YAML indentation, required frontmatter fields, unique project slugs, numeric `order` values and non-empty Markdown bodies.
- **A project route is missing from the static output:** ensure its Markdown file has a `slug`, then rebuild; project routes are generated from the parsed content.
- **Assets or links fail under a repository subpath:** set `VITE_BASE_PATH` to `/<repository-name>/` for local builds. GitHub Actions derives it from `GITHUB_REPOSITORY`.
- **Pages deploys but is not published:** verify that GitHub Pages is enabled with GitHub Actions as its source and inspect the Actions run for deployment errors.
