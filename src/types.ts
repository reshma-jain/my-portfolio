export interface MarkdownDocument {
  body: string;
  [key: string]: unknown;
}

export interface Profile extends MarkdownDocument {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedin: string;
  experience: string;
  education: { degree: string; institution: string; period?: string }[];
  languages: string[];
}

export interface SkillCategory {
  name: string;
  items: string[];
}

export interface ExperienceEntry extends MarkdownDocument {
  company: string;
  role: string;
  period: string;
  startDate: string;
  order: number;
  domains: string[];
  technologies: string[];
}

export interface Project extends MarkdownDocument {
  title: string;
  slug: string;
  company: string;
  role: string;
  description: string;
  featured: boolean;
  order: number;
  category: string;
  visual: string;
  technologies: string[];
}
