import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentRoot = path.join(root, 'content');
const outputFile = path.join(root, 'src/generated/portfolio-content.json');
const checkOnly = process.argv.includes('--check');

async function readMarkdown(file) {
  const source = await readFile(file, 'utf8');
  const parsed = matter(source);
  if (!parsed.data || typeof parsed.data !== 'object' || Array.isArray(parsed.data)) {
    throw new Error(`${path.relative(root, file)} must have YAML frontmatter.`);
  }
  if (!parsed.content.trim()) {
    throw new Error(`${path.relative(root, file)} must include Markdown content.`);
  }
  return { ...parsed.data, body: parsed.content.trim() };
}

async function readDirectory(directory) {
  const entries = (await readdir(directory, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => path.join(directory, entry.name))
    .sort();
  return Promise.all(entries.map(readMarkdown));
}

function requireFields(value, fields, label) {
  const missing = fields.filter((field) => value[field] === undefined || value[field] === null || value[field] === '');
  if (missing.length) {
    throw new Error(`${label} is missing required frontmatter: ${missing.join(', ')}.`);
  }
}

function validateList(items, fields, label) {
  if (!items.length) throw new Error(`No ${label} Markdown files were found.`);
  items.forEach((item, index) => {
    requireFields(item, fields, `${label} item ${index + 1}`);
    if (!Number.isFinite(Number(item.order))) {
      throw new Error(`${label} item ${index + 1} must have a numeric order.`);
    }
    if (!Array.isArray(item.technologies)) {
      throw new Error(`${label} item ${index + 1} must have a technologies list.`);
    }
  });
  const slugs = items.map((item) => item.slug).filter(Boolean);
  if (new Set(slugs).size !== slugs.length) {
    throw new Error(`${label} Markdown files must have unique slugs.`);
  }
}

async function main() {
  const [profile, about, skills, experience, projects] = await Promise.all([
    readMarkdown(path.join(contentRoot, 'profile.md')),
    readMarkdown(path.join(contentRoot, 'about.md')),
    readMarkdown(path.join(contentRoot, 'skills.md')),
    readDirectory(path.join(contentRoot, 'experience')),
    readDirectory(path.join(contentRoot, 'projects')),
  ]);

  requireFields(profile, ['name', 'title', 'location', 'experience', 'linkedin', 'email', 'education', 'languages'], 'profile.md');
  requireFields(about, ['title', 'description'], 'about.md');
  requireFields(skills, ['title', 'description', 'categories'], 'skills.md');
  if (!Array.isArray(skills.categories) || !skills.categories.length) {
    throw new Error('skills.md must define at least one skill category.');
  }
  skills.categories.forEach((category, index) => {
    if (!category.name || !Array.isArray(category.items) || !category.items.length) {
      throw new Error(`skills.md category ${index + 1} must have a name and a non-empty items list.`);
    }
  });
  validateList(experience, ['company', 'role', 'period', 'startDate', 'order'], 'experience');
  validateList(projects, ['title', 'slug', 'company', 'role', 'description', 'category', 'visual', 'order', 'featured'], 'project');
  if (experience.some((entry) => !Array.isArray(entry.domains))) {
    throw new Error('Every experience entry must have a domains list.');
  }
  if (projects.some((project) => !Array.isArray(project.technologies))) {
    throw new Error('Every project must have a technologies list.');
  }
  if (projects.some((project) => typeof project.featured !== 'boolean')) {
    throw new Error('Every project must set featured to true or false.');
  }

  const content = {
    profile,
    about,
    skills,
    experience: experience.sort((a, b) => Number(a.order) - Number(b.order)),
    projects: projects.sort((a, b) => Number(a.order) - Number(b.order)),
  };
  if (!checkOnly) {
    await mkdir(path.dirname(outputFile), { recursive: true });
    await writeFile(outputFile, `${JSON.stringify(content, null, 2)}\n`);
  }
  console.log(`Validated ${experience.length} experience entries and ${projects.length} projects.`);
}

main().catch((error) => {
  console.error(`Content validation failed: ${error.message}`);
  process.exitCode = 1;
});
