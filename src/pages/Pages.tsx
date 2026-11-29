import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Download, Mail, MapPin, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getAbout, getExperience, getFeaturedProjects, getProfile, getProject, getProjects, getSkills } from '../content/loadContent';
import { MarkdownContent } from '../components/MarkdownContent';
import { ProjectVisual } from '../components/ProjectVisual';

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span className="eyebrow-dot" />{children}</p>;
}

function PageIntro({ label, title, description }: { label: string; title: string; description?: string }) {
  return (
    <div className="page-intro">
      <Eyebrow>{label}</Eyebrow>
      <h1>{title}</h1>
      {description && <p className="page-lede">{description}</p>}
    </div>
  );
}

function SectionHeading({ eyebrow, title, link, to }: { eyebrow: string; title: string; link?: string; to?: string }) {
  return (
    <div className="section-heading">
      <div><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2></div>
      {link && to && <Link className="text-link" to={to}>{link}<ArrowRight size={16} /></Link>}
    </div>
  );
}

function ProjectCard({ project, index }: { project: ReturnType<typeof getProjects>[number]; index: number }) {
  return (
    <Link className={`project-card project-card-${index + 1}`} to={`/projects/${project.slug}`}>
      <ProjectVisual variant={project.visual} compact />
      <div className="project-card-content">
        <div className="project-card-meta"><span>{project.category}</span><span>{String(index + 1).padStart(2, '0')}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-row">{project.technologies.slice(0, 3).map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div>
        <span className="card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
      </div>
    </Link>
  );
}

export function HomePage() {
  const profile = getProfile();
  const projects = getFeaturedProjects();
  const experience = getExperience();
  const skills = getSkills();
  return (
    <main id="main-content">
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <Eyebrow>Lead UI/UX Engineer <span className="eyebrow-divider">/</span> {profile.location}</Eyebrow>
            <h1>Designing clarity<br />for <em>complex</em> work.</h1>
            <p className="hero-description">I shape intuitive workflows for enterprise products, bringing together user experience, thoughtful systems and frontend engineering.</p>
            <div className="hero-actions">
              <Link className="button button-dark" to="/projects">View my work <ArrowRight size={16} /></Link>
              <Link className="button button-outline" to="/contact">Get in touch <ArrowUpRight size={16} /></Link>
            </div>
            <a className="hero-social" href={profile.linkedin} target="_blank" rel="noreferrer">
              <span className="social-dot" /> Connect on LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-art-backdrop" />
            <div className="hero-monogram">R<span>.</span></div>
            <div className="hero-note hero-note-top"><span>01</span><div><b>Thoughtful design</b><small>From insight to interface</small></div></div>
            <div className="hero-note hero-note-bottom"><span>02</span><div><b>Enterprise experience</b><small>12+ years across complex products</small></div></div>
            <div className="hero-art-caption">Design <span>+</span> Engineering</div>
            <div className="hero-art-ring" />
          </div>
        </div>
        <div className="container hero-bottom">
          <span>Scroll to explore</span><ArrowDown size={16} /><span className="hero-bottom-line" />
          <span className="hero-bottom-right">Independent thinking. Collaborative delivery.</span>
        </div>
      </section>

      <section className="intro-strip">
        <div className="container intro-strip-inner">
          <span className="section-index">01 / PROFILE</span>
          <p>{profile.body}</p>
          <Link className="text-link" to="/about">More about me <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="section section-work">
        <div className="container">
          <SectionHeading eyebrow="Selected work" title="Complex products, made clearer." link="Explore all projects" to="/projects" />
          <div className="project-grid">
            {projects.slice(0, 3).map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
          </div>
        </div>
      </section>

      <section className="section section-expertise">
        <div className="container expertise-grid">
          <div className="expertise-copy">
            <Eyebrow>How I contribute</Eyebrow>
            <h2>Bridging the space between <em>people, products</em> and technology.</h2>
            <p>From early discovery to the details of implementation, I help teams turn complex requirements into coherent, usable experiences.</p>
            <Link className="text-link" to="/skills">Explore capabilities <ArrowRight size={16} /></Link>
          </div>
          <div className="expertise-list">
            {skills.categories.slice(0, 4).map((category, index) => (
              <div className="expertise-item" key={category.name}>
                <span>0{index + 1}</span>
                <div><h3>{category.name}</h3><p>{category.items.slice(0, 5).join(' · ')}</p></div>
                <ArrowUpRight size={16} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-career">
        <div className="container career-grid">
          <div className="career-heading">
            <Eyebrow>Career journey</Eyebrow>
            <h2>Built through curiosity, care and collaboration.</h2>
            <Link className="text-link" to="/experience">View full experience <ArrowRight size={16} /></Link>
          </div>
          <div className="career-timeline">
            {experience.slice(0, 3).map((entry) => (
              <div className="career-row" key={entry.company}>
                <span className="career-date">{entry.period}</span>
                <div><h3>{entry.role}</h3><p>{entry.company}</p></div>
                <ArrowUpRight size={15} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner />
    </main>
  );
}

export function AboutPage() {
  const about = getAbout();
  const profile = getProfile();
  return (
    <main id="main-content" className="page-main">
      <div className="container">
        <PageIntro label="A little about me" title="Thoughtful design starts with understanding." description={`${profile.title} with ${profile.experience} of experience working across enterprise products and design-led engineering.`} />
        <div className="about-layout">
          <div className="about-aside">
            <div className="about-monogram">R<span>.</span></div>
            <div className="about-facts">
              <p><span>Based in</span>{profile.location}</p>
              <p><span>Focus</span>Enterprise UX & engineering</p>
              <p><span>Experience</span>{profile.experience}</p>
            </div>
          </div>
          <div className="about-copy"><MarkdownContent>{about.body}</MarkdownContent></div>
        </div>
        <section className="values-grid">
          <div><span>01</span><h3>Make complexity usable</h3><p>Understand the real task, surface what matters and make the next step clear.</p></div>
          <div><span>02</span><h3>Design for the whole journey</h3><p>Connect research, structure, interface details and implementation into one experience.</p></div>
          <div><span>03</span><h3>Build together</h3><p>Bring design, product and engineering into the conversation early and often.</p></div>
        </section>
      </div>
    </main>
  );
}

export function ExperiencePage() {
  const experience = getExperience();
  return (
    <main id="main-content" className="page-main">
      <div className="container">
        <PageIntro label="Experience" title="A career shaped by collaboration." description="More than twelve years working across design, frontend engineering and enterprise product delivery." />
        <div className="experience-list">
          {experience.map((entry, index) => (
            <article className="experience-entry" key={entry.company}>
              <div className="experience-number">0{index + 1}</div>
              <div className="experience-primary">
                <p className="experience-period">{entry.period}</p>
                <h2>{entry.role}</h2>
                <h3>{entry.company}</h3>
                <MarkdownContent>{entry.body}</MarkdownContent>
              </div>
              <div className="experience-details">
                <div><span>Domains</span><p>{entry.domains.join(' · ')}</p></div>
                <div><span>Tools & technology</span><div className="tag-row">{entry.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export function ProjectsPage() {
  const projects = getProjects();
  return (
    <main id="main-content" className="page-main">
      <div className="container">
        <PageIntro label="Selected work" title="Thoughtful interfaces for demanding work." description="A selection of enterprise products across banking, financial services and research. Confidential products are represented with abstract visuals rather than product screenshots." />
        <div className="project-grid project-grid-all">
          {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </div>
      </div>
    </main>
  );
}

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const project = getProject(slug);
  if (!project) return <Navigate to="/projects" replace />;
  const projects = getProjects();
  const projectIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main id="main-content" className="page-main project-detail">
      <div className="container">
        <Link className="back-link" to="/projects"><ArrowLeft size={16} /> All projects</Link>
        <div className="detail-heading">
          <Eyebrow>{project.category} <span className="eyebrow-divider">/</span> {project.company}</Eyebrow>
          <h1>{project.title}</h1>
          <p className="page-lede">{project.description}</p>
        </div>
        <ProjectVisual variant={project.visual} />
        <div className="detail-summary">
          <div><span>Role</span><p>{project.role}</p></div>
          <div><span>Company</span><p>{project.company}</p></div>
          <div><span>Focus</span><p>{project.category}</p></div>
        </div>
        <div className="detail-content-grid">
          <div className="detail-content"><MarkdownContent>{project.body}</MarkdownContent></div>
          <aside className="detail-sidebar">
            <p className="eyebrow">Technology</p>
            <div className="detail-tech">{project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div>
            <div className="detail-note"><Sparkles size={17} /><p>Project visuals are abstract illustrations created for this portfolio and are not product screenshots.</p></div>
          </aside>
        </div>
        <Link className="next-project" to={`/projects/${nextProject.slug}`}>
          <span>Next project</span><strong>{nextProject.title}</strong><ArrowRight size={20} />
        </Link>
      </div>
    </main>
  );
}

export function SkillsPage() {
  const skills = getSkills();
  return (
    <main id="main-content" className="page-main">
      <div className="container">
        <PageIntro label="Capabilities" title="A toolkit for thoughtful product work." description={skills.description} />
        <div className="skills-intro"><MarkdownContent>{skills.body}</MarkdownContent></div>
        <div className="skills-grid">
          {skills.categories.map((category, index) => (
            <section className="skill-category" key={category.name}>
              <span className="skill-number">0{index + 1}</span>
              <h2>{category.name}</h2>
              <ul>{category.items.map((skill) => <li key={skill}><Check size={14} />{skill}</li>)}</ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

export function ContactPage() {
  const profile = getProfile();
  return (
    <main id="main-content" className="page-main">
      <div className="container contact-layout">
        <div>
          <PageIntro label="Contact" title="Let’s make something clearer." description="For conversations about product design, enterprise UX or collaborative opportunities, get in touch." />
          <p className="contact-note">I’m always glad to connect with people who care about making complex experiences work better.</p>
        </div>
        <div className="contact-card">
          <div className="contact-card-top"><span>Start a conversation</span><ArrowUpRight size={18} /></div>
          <a className="contact-method" href={`mailto:${profile.email}`}><span><Mail size={18} /></span><div><small>Email</small><strong>{profile.email}</strong></div><ArrowUpRight size={16} /></a>
          <a className="contact-method" href={profile.linkedin} target="_blank" rel="noreferrer"><span className="linkedin-mark">in</span><div><small>LinkedIn</small><strong>Connect professionally</strong></div><ArrowUpRight size={16} /></a>
          <div className="contact-method contact-location"><span><MapPin size={18} /></span><div><small>Location</small><strong>{profile.location}</strong></div></div>
        </div>
      </div>
    </main>
  );
}

export function ResumePage() {
  const profile = getProfile();
  const experience = getExperience();
  return (
    <main id="main-content" className="page-main">
      <div className="container">
        <PageIntro label="Resume" title="Experience, at a glance." description={`${profile.name} · ${profile.title} · ${profile.location}`} />
        <a className="button button-dark resume-download" href={`${import.meta.env.BASE_URL}resume.pdf`} download="Reshma-Jain-Resume.pdf">
          Download resume PDF <Download size={16} aria-hidden="true" />
        </a>
        <div className="resume-notice"><span>RJ</span><p>This PDF is generated from the public portfolio content. It excludes the private source document and phone number.</p></div>
        <section className="resume-section">
          <h2>Profile</h2><p>{profile.body}</p>
        </section>
        <section className="resume-section">
          <h2>Experience</h2>
          <div className="resume-entries">{experience.map((entry) => <article key={entry.company}><span>{entry.period}</span><div><h3>{entry.role}</h3><p>{entry.company}</p><MarkdownContent>{entry.body}</MarkdownContent></div></article>)}</div>
        </section>
        <section className="resume-section">
          <h2>Education</h2>
          <div className="education-list">{profile.education.map((item) => <div key={item.degree}><div><h3>{item.degree}</h3><p>{item.institution}</p></div>{item.period && <span>{item.period}</span>}</div>)}</div>
        </section>
        <section className="resume-section resume-languages">
          <h2>Languages</h2><p>{profile.languages.join(' · ')}</p>
        </section>
        <Link className="button button-dark resume-contact" to="/contact">Get in touch <ArrowUpRight size={16} /></Link>
      </div>
    </main>
  );
}

function ContactBanner() {
  return (
    <section className="contact-banner">
      <div className="container contact-banner-inner">
        <div><Eyebrow>Have a project in mind?</Eyebrow><h2>Let’s make the complex<br /><em>feel simple.</em></h2></div>
        <Link className="button button-light" to="/contact">Start a conversation <ArrowUpRight size={16} /></Link>
      </div>
    </section>
  );
}

export function NotFoundPage() {
  return (
    <main id="main-content" className="page-main">
      <div className="container not-found"><Eyebrow>404 / Not found</Eyebrow><h1>This page took a different path.</h1><p>The page may have moved or the link may be incorrect.</p><Link className="button button-dark" to="/">Back to homepage <ArrowRight size={16} /></Link></div>
    </main>
  );
}
