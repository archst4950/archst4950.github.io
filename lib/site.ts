import { courses, type Work } from "@/content/teaching";

/** Prefix a site path ("/img/...") with the base path the site is served from. */
export const u = (p: string) => (p.startsWith("/") ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + p : p);

export const course = courses.find((c) => c.slug === "digital-fabrication")!;
export const TERM = "Fall 2026";
export const work = course.work.filter((w) => w.term === TERM);
export const pages = work.filter((w) => w.slug);

export const summary = [
  "A cross-listed course: ARCHST 4950 for undergraduates is taught together with ARCHST 7950 for graduate students. Parametric Design and Digital Fabrication introduces computational design and digital fabrication as part of the architectural design process. Students learn visual programming and parametric modeling in Rhino and Grasshopper, then fabricate their work with laser cutting and 3D printing.",
  "In Fall 2026 the course runs in three parts. Students first design a parametric business card and a holder for it as one coordinated set, sharing a pattern, module or geometric language and carrying a representation of Mizzou, and fabricate them by laser cutting, 3D printing or both. They then co-design the Pocket Sensor Pod with INFOTC 4980 Senior Capstone teams: a carried enclosure for a Raspberry Pi 5 kit that records air quality, temperature, humidity, light, thermal and 360-degree images and GPS location during a walk. The third part, a parametric neighborhood, comes later in the semester.",
];

export type Section = { id: string; title: string; group?: string; note: string; files: { text: string; href: string }[] };

export const sections: Section[] = [
  {
    id: "card-holder",
    title: "Competition: Card Holder",
    group: "Business card holder competition",
    note: "Each student designed a parametric business card and a card holder in Grasshopper, with a clear parametric logic linking the two, then fabricated the holder by laser cutting, 3D printing or both. Submissions: two 11 x 17 in posters, one for the card and one for the holder, and the physical models.",
    files: [{ text: "Competition brief (PDF)", href: "/files/ARCHST4950_Fall2026_Business-Card-Holder_Brief.pdf" }],
  },
  {
    id: "sensor-pod",
    title: "Pocket Sensor Pod, co-designed with an engineering team",
    group: "Pocket Sensor Pod",
    note: "Pairs of students worked with INFOTC 4980 Senior Capstone teams, who built the electronics and software, to design, print and assemble a carried enclosure for the Raspberry Pi sensor kit, along with a way to carry it on a walk.",
    files: [{ text: "Pod intro handout (PDF)", href: "/files/ARCHST4950_Fall2026_Pocket-Sensor-Pod_Intro.pdf" }],
  },
  {
    id: "neighborhood",
    title: "Parametric Neighborhood",
    note: "Coming later in the semester.",
    files: [],
  },
];

export const inGroup = (g?: string): Work[] => (g ? work.filter((w) => w.group === g) : []);
export const MAIN = "https://amanjayedi.com";
