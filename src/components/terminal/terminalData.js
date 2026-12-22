// Thin adapter over the site's single source of truth (@constants).
// Terminal commands must never hardcode portfolio facts — they read
// through here so the terminal and the normal UI can never drift apart.
import {
  experiences,
  technologies,
  projects,
  certifications,
  education,
  languages,
  contactInfo,
  yearsExperience,
  developerToolsBio,
  bio,
} from "@constants";
import { CV } from "@assets";

export {
  experiences,
  technologies,
  projects,
  certifications,
  education,
  languages,
  contactInfo,
  developerToolsBio,
  bio,
  CV,
};

export const profile = {
  name: "Mouad Fliti",
  title: `${contactInfo.title} · ${contactInfo.focus}`,
  location: contactInfo.location,
  yearsExperience,
};

export const skillCategories = Array.from(
  new Set(technologies.map((t) => t.category).filter(Boolean))
).sort();

export function getSkillsByCategory(category) {
  if (!category) return technologies;
  if (category.toLowerCase() === "devops") return technologies.filter(t => t.category === "cloud");
  if (category.toLowerCase() === "tools") return technologies.filter(t => t.category === "testing");
  const needle = category.toLowerCase();
  return technologies.filter((t) => t.category?.toLowerCase() === needle);
}

export const projectSlugs = projects.map((p) => p.slug);

export function findProject(slugOrName) {
  const needle = slugOrName.toLowerCase().trim();
  return projects.find(
    (p) => p.slug === needle || p.name.toLowerCase() === needle || p.aliases?.includes(needle)
  );
}

// Maps a friendly section name to the real DOM anchor id used by
// SectionWrapper / Tech.jsx, so `open <section>` never hardcodes a URL.
export const sectionAnchors = {
  about: "about",
  experience: "work",
  work: "work",
  credentials: "credentials",
  education: "credentials",
  certifications: "credentials",
  skills: "skills",
  projects: "projects",
  work_projects: "projects",
  writing: "linkedin",
  linkedin: "linkedin",
  contact: "contact",
};
