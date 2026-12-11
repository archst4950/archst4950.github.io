import type { Section } from "@/lib/site";

export const config = {
  course: "digital-fabrication",
  term: "Fall 2026",
  short: "Digital Fabrication",
  description: "ARCHST 4950 / 7950, Fall 2026, University of Missouri. Student work: business card holder competition, Pocket Sensor Pod and parametric neighborhood.",
  footer: "Department of Architectural Studies, University of Missouri",
  summary: [
    "A cross-listed course: ARCHST 4950 for undergraduates is taught together with ARCHST 7950 for graduate students. Parametric Design and Digital Fabrication introduces computational design and digital fabrication as part of the architectural design process. Students learn visual programming and parametric modeling in Rhino and Grasshopper, then fabricate their work with laser cutting and 3D printing.",
    "In Fall 2026 the course runs in three parts. Students first design a parametric business card and a holder for it as one coordinated set, sharing a pattern, module or geometric language and carrying a representation of Mizzou, and fabricate them by laser cutting, 3D printing or both. They then co-design the Pocket Sensor Pod with INFOTC 4980 Senior Capstone teams: a carried enclosure for a Raspberry Pi 5 kit that records air quality, temperature, humidity, light, thermal and 360-degree images and GPS location during a walk. The third part, a parametric neighborhood, comes later in the semester.",
  ] as string[] | undefined,
  deliverables: [
    { text: "Competition: Card Holder", href: "/fall-2026/card-holder/" },
    { text: "Pocket Sensor Pod, co-designed with an engineering team", href: "/fall-2026/sensor-pod/" },
    { text: "Parametric Neighborhood", href: "/fall-2026/neighborhood/" },
  ] as { text: string; href?: string }[] | undefined,
  sections: [
    {
      id: "card-holder",
      nav: "Card Holder",
      title: "Competition: Card Holder",
      group: "Business card holder competition",
      short: "A parametric business card and a holder for it, designed as one set and fabricated by laser cutting or 3D printing.",
      cover: "/work/digital-fabrication/fall-2026/card-holders/nebekaitlyn/cover.jpg",
      note: "Each student designed a parametric business card and a card holder in Grasshopper, with a clear parametric logic linking the two, then fabricated the holder by laser cutting, 3D printing or both. Submissions: two 11 × 17 in posters, one for the card and one for the holder, and the physical models.",
      files: [{ text: "Competition brief (PDF)", href: "/files/ARCHST4950_Fall2026_Business-Card-Holder_Brief.pdf" }],
    },
    {
      id: "sensor-pod",
      nav: "Sensor Pod",
      title: "Pocket Sensor Pod, co-designed with an engineering team",
      group: "Pocket Sensor Pod",
      short: "Carried enclosures for a Raspberry Pi sensor kit, co-designed with INFOTC 4980 Senior Capstone teams.",
      cover: "/work/digital-fabrication/fall-2026/pod-03/cover.jpg",
      note: "Pairs of students worked with INFOTC 4980 Senior Capstone teams, who built the electronics and software, to design, print and assemble a carried enclosure for the Raspberry Pi sensor kit, along with a way to carry it on a walk.",
      files: [{ text: "Pod intro handout (PDF)", href: "/files/ARCHST4950_Fall2026_Pocket-Sensor-Pod_Intro.pdf" }],
    },
    { id: "neighborhood", nav: "Neighborhood", title: "Parametric Neighborhood", short: "To be uploaded.", note: "To be uploaded.", files: [] },
  ] as Section[],
};
