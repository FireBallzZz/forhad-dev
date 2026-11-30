import { projects, type Project } from "./content";

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Previous and next projects for case-study navigation (wraps around). */
export function neighbours(slug: string): { prev: Project; next: Project } | null {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return null;
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
}

/** Links that actually go somewhere (placeholders are filtered out). */
export function liveLinks(p: Project) {
  return p.links.filter((l) => /^https?:\/\//.test(l.href.trim()));
}

export const KIND_LABEL: Record<Project["kind"], string> = {
  research: "Research",
  fullstack: "Full-stack",
  ml: "Machine learning",
};
