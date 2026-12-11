import { courses, type Work } from "@/content/teaching";
import { config } from "@/site.config";

/** Prefix a site path ("/img/...") with the base path the site is served from. */
export const u = (p: string) => (p.startsWith("/") ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + p : p);

export type Section = { id: string; title: string; nav?: string; group?: string; all?: boolean; note: string; files: { text: string; href: string }[] };

export const site = config;
export const course = courses.find((c) => c.slug === config.course)!;
export const TERM = config.term;
export const work = course.work.filter((w) => w.term === TERM);
export const pages = work.filter((w) => w.slug);
export const summary = config.summary ?? course.summary;
export const sections: Section[] = config.sections;
export const deliverables: { text: string; href?: string }[] =
  config.deliverables ?? course.deliverables.map((text) => ({ text }));

export const inSection = (s: Section): Work[] => (s.all ? work.filter((w) => w.slug) : s.group ? work.filter((w) => w.group === s.group) : []);
/** The section a project page belongs to, for its breadcrumb. */
export const sectionOf = (w: Work) => sections.find((s) => inSection(s).includes(w)) ?? sections[0];
