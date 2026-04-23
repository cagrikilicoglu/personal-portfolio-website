import { projects } from "@/content/projects";

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 2) {
  return projects.filter((project) => project.slug !== currentSlug).slice(0, limit);
}

export function formatCategory(category: string) {
  return category.replace(/-/g, " ");
}

export function isExternalUrl(url: string) {
  return /^https?:\/\//.test(url);
}
