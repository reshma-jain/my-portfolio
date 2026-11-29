import rawContent from '../generated/portfolio-content.json';
import type { ExperienceEntry, Profile, Project, SkillCategory } from '../types';

interface ContentBundle {
  profile: Profile;
  about: { title: string; description: string; body: string };
  skills: { title: string; description: string; categories: SkillCategory[]; body: string };
  experience: ExperienceEntry[];
  projects: Project[];
}

const content = rawContent as ContentBundle;

export const getProfile = () => content.profile;
export const getAbout = () => content.about;
export const getSkills = () => content.skills;
export const getExperience = () => content.experience;
export const getProjects = () => content.projects;
export const getFeaturedProjects = () => content.projects.filter((project) => project.featured);
export const getProject = (slug: string) => content.projects.find((project) => project.slug === slug);
