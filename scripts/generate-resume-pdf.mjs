import { createWriteStream } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { finished } from 'node:stream/promises';
import PDFDocument from 'pdfkit';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentPath = path.join(root, 'src/generated/portfolio-content.json');
const outputPath = path.join(root, 'public/resume.pdf');
const content = JSON.parse(await readFile(contentPath, 'utf8'));
const { profile, skills, experience, projects } = content;
const pageMargin = 48;

function plainText(markdown) {
  return markdown
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim();
}

async function generate() {
  await mkdir(path.dirname(outputPath), { recursive: true });
  const output = createWriteStream(outputPath);
  const pdf = new PDFDocument({
    size: 'A4',
    margins: { top: 48, bottom: 45, left: pageMargin, right: pageMargin },
    info: {
      Title: `${profile.name} — Resume`,
      Author: profile.name,
      Subject: `${profile.title} profile and experience`,
    },
  });
  pdf.pipe(output);
  const pageWidth = pdf.page.width;
  const contentWidth = pageWidth - pageMargin * 2;
  const ink = '#29362f';
  const muted = '#657168';
  const accent = '#71854c';
  const line = '#d9ded2';

  function ensureSpace(height) {
    if (pdf.y + height > pdf.page.height - pageMargin) pdf.addPage();
  }

  function sectionHeading(label) {
    ensureSpace(34);
    pdf.x = pageMargin;
    pdf.moveDown(0.7);
    const y = pdf.y;
    pdf.font('Helvetica-Bold').fontSize(10).fillColor(accent).text(label.toUpperCase(), pageMargin, y);
    pdf.moveTo(pageMargin, pdf.y + 3).lineTo(pageWidth - pageMargin, pdf.y + 3).strokeColor(line).lineWidth(0.7).stroke();
    pdf.y += 12;
    pdf.x = pageMargin;
  }

  function paragraph(text, options = {}) {
    const value = plainText(text);
    if (!value) return;
    pdf.font('Helvetica').fontSize(options.fontSize ?? 8.7).fillColor(muted);
    const height = pdf.heightOfString(value, { width: contentWidth, lineGap: 2 });
    ensureSpace(height + 8);
    pdf.text(value, pageMargin, pdf.y, { width: contentWidth, lineGap: 2 });
    pdf.moveDown(options.gap ?? 0.35);
  }

  pdf.rect(0, 0, pageWidth, 126).fill(ink);
  pdf.font('Helvetica-Bold').fontSize(27).fillColor('#f6f5ee').text(profile.name, pageMargin, 34, { width: contentWidth });
  pdf.font('Helvetica').fontSize(11).fillColor('#d2dfb0').text(profile.title, pageMargin, 70, { width: contentWidth });
  pdf.fontSize(8.5).fillColor('#e1e6dc').text(
    `${profile.location}  |  ${profile.email}  |  ${profile.linkedin}`,
    pageMargin,
    96,
    { width: contentWidth },
  );
  pdf.y = 145;

  sectionHeading('Profile');
  paragraph(profile.body, { fontSize: 9.1, gap: 0.2 });

  sectionHeading('Core capabilities');
  for (const category of skills.categories) {
    ensureSpace(22);
    const y = pdf.y;
    pdf.font('Helvetica-Bold').fontSize(8.7).fillColor(ink).text(`${category.name}:`, pageMargin, y, { continued: true });
    pdf.font('Helvetica').fontSize(8.4).fillColor(muted).text(` ${category.items.join(' · ')}`, { width: contentWidth });
    pdf.moveDown(0.2);
    pdf.x = pageMargin;
  }

  sectionHeading('Professional experience');
  for (const entry of experience) {
    ensureSpace(44);
    const y = pdf.y;
    pdf.font('Helvetica-Bold').fontSize(9.5).fillColor(ink).text(`${entry.role} | ${entry.company}`, pageMargin, y, { width: contentWidth - 135 });
    pdf.font('Helvetica').fontSize(8).fillColor(accent).text(entry.period, pageMargin + contentWidth - 135, y, { width: 135, align: 'right' });
    pdf.y = Math.max(pdf.y, y + 15);
    pdf.x = pageMargin;
    for (const section of entry.body.split(/\n{2,}/)) paragraph(section, { fontSize: 8.3, gap: 0.15 });
    pdf.moveDown(0.25);
  }

  sectionHeading('Selected projects');
  for (const project of projects) {
    ensureSpace(35);
    pdf.x = pageMargin;
    pdf.font('Helvetica-Bold').fontSize(8.8).fillColor(ink).text(project.title, { width: contentWidth });
    pdf.font('Helvetica').fontSize(8.1).fillColor(muted).text(project.description, { width: contentWidth, lineGap: 1 });
    pdf.font('Helvetica-Oblique').fontSize(7.7).fillColor(accent).text(project.technologies.join(' · '), { width: contentWidth });
    pdf.moveDown(0.35);
  }

  sectionHeading('Education & languages');
  for (const item of profile.education) {
    const detail = item.period ? `${item.institution} | ${item.period}` : item.institution;
    pdf.font('Helvetica-Bold').fontSize(8.5).fillColor(ink).text(item.degree, { width: contentWidth, continued: true });
    pdf.font('Helvetica').fontSize(8.3).fillColor(muted).text(`  ${detail}`, { width: contentWidth });
    pdf.moveDown(0.15);
  }
  paragraph(`Languages: ${profile.languages.join(' · ')}`, { fontSize: 8.3, gap: 0 });

  pdf.end();
  await finished(output);
  console.log(`Generated public resume PDF: ${path.relative(root, outputPath)}.`);
}

generate().catch((error) => {
  console.error(`Resume PDF generation failed: ${error.message}`);
  process.exitCode = 1;
});
