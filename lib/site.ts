import { courses, shortName, type Work } from "@/content/teaching";
import { config } from "@/site.config";

/** Prefix a site path ("/img/...") with the base path the site is served from. */
export const u = (p: string) => (p.startsWith("/") ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + p : p);

/** A part of the semester shown as one circle, such as a competition. */
export type Section = { id: string; title: string; nav?: string; short: string; cover?: string; group?: string; note: string; files: { text: string; href: string }[] };

export const site = config;
export const course = courses.find((c) => c.slug === config.course)!;
export const TERM = config.term;
export const TERM_SLUG = TERM.toLowerCase().replace(/\s+/g, "-");
export const work = course.work.filter((w) => w.term === TERM);
export const pages = work.filter((w) => w.slug);
export const summary = config.summary ?? course.summary;
export const sections: Section[] = config.sections;
export const deliverables: { text: string; href?: string }[] =
  config.deliverables ?? course.deliverables.map((text) => ({ text }));

export const inSection = (s: Section): Work[] => (s.group ? work.filter((w) => w.group === s.group) : []);
/** The section a project page belongs to, for its breadcrumb. */
export const sectionOf = (w: Work) => sections.find((s) => inSection(s).includes(w));

/** The circles on a semester page: its sections, or its projects when there are none. */
export type Tile = { href: string; cover?: string; title: string; sub: string; short: string };
export const tiles: Tile[] = sections.length
  ? sections.map((s) => ({ href: `/${TERM_SLUG}/${s.id}/`, cover: s.cover, title: s.nav ?? s.title, sub: inSection(s).length ? `${inSection(s).length} projects` : "To be uploaded", short: s.short }))
  : pages.map((w) => ({ href: `/${TERM_SLUG}/${w.slug}/`, cover: w.cover, title: shortName(w), sub: w.students.split(", ").length > 2 ? `${w.students.split(", ")[0]} and others` : w.students.replace(", ", " and "), short: w.project.includes(":") ? w.project.split(":").slice(1).join(":").trim().replace(/^./, (x) => x.toUpperCase()) : "" }));
