import { courses, shortName, type Work } from "@/content/teaching";
import { config } from "@/site.config";

/** Prefix a site path ("/img/...") with the base path the site is served from. */
export const u = (p: string) => (p.startsWith("/") ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + p : p);

/** A part of a semester shown as one circle, such as a competition. */
export type Section = { id: string; title: string; nav?: string; short: string; cover?: string; group?: string; note: string; files: { text: string; href: string }[] };
export type TermConfig = { term: string; sections: Section[]; deliverables?: { text: string; href?: string }[] };
/** The circles on a semester page: its sections, or its projects when there are none. */
export type Tile = { href: string; cover?: string; title: string; sub: string; short: string };

export const site = config;
export const course = courses.find((c) => c.slug === config.course)!;
export const summary = config.summary ?? course.summary;

const slugOf = (t: string) => t.toLowerCase().replace(/\s+/g, "-");

function build(tc: TermConfig) {
  const slug = slugOf(tc.term);
  const work = course.work.filter((w) => w.term === tc.term);
  const pages = work.filter((w) => w.slug);
  const inSection = (s: Section): Work[] => (s.group ? work.filter((w) => w.group === s.group) : []);
  const sectionOf = (w: Work) => tc.sections.find((s) => inSection(s).includes(w));
  const tiles: Tile[] = tc.sections.length
    ? tc.sections.map((s) => ({ href: `/${slug}/${s.id}/`, cover: s.cover, title: s.nav ?? s.title, sub: inSection(s).filter((w) => w.slug).length ? `${inSection(s).filter((w) => w.slug).length} projects` : "To be uploaded", short: s.short }))
    : pages.map((w) => ({ href: `/${slug}/${w.slug}/`, cover: w.cover, title: shortName(w), sub: w.students.split(", ").length > 2 ? `${w.students.split(", ")[0]} and others` : w.students.replace(", ", " and "), short: w.project.includes(":") ? w.project.split(":").slice(1).join(":").trim().replace(/^./, (x) => x.toUpperCase()) : "" }));
  return { ...tc, slug, work, pages, inSection, sectionOf, tiles };
}

export type Term = ReturnType<typeof build>;
export const terms: Term[] = config.terms.map(build);
export const termBy = (slug: string) => terms.find((t) => t.slug === slug);
