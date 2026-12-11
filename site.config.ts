import type { TermConfig } from "@/lib/site";

export const config = {
  course: "digital-fabrication",
  short: "Digital Fabrication",
  description: "ARCHST 4950 / 7950 Parametric Design and Digital Fabrication, University of Missouri: student work by semester.",
  footer: "Department of Architectural Studies, University of Missouri",
  summary: undefined as string[] | undefined,
  terms: [
    {
      term: "Fall 2026",
      deliverables: [
        { text: "Competition: Card Holder", href: "/fall-2026/card-holder/" },
        { text: "Pocket Sensor Pod, co-designed with an engineering team", href: "/fall-2026/sensor-pod/" },
        { text: "Parametric Neighborhood", href: "/fall-2026/neighborhood/" },
      ],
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
          files: [{ text: "Project brief (PDF)", href: "/files/ARCHST4950_Fall2026_Pocket-Sensor-Pod_Brief.pdf" }],
        },
        { id: "neighborhood", nav: "Neighborhood", title: "Parametric Neighborhood", short: "To be uploaded.", note: "To be uploaded.", files: [] },
      ],
    },
    {
      term: "Fall 2025",
      deliverables: [
        { text: "Competition: Phone Holder", href: "/fall-2025/phone-holder/" },
        { text: "Client Project: a parametric collection for a client", href: "/fall-2025/client-project/" },
      ],
      sections: [
        {
          id: "phone-holder",
          nav: "Phone Holder",
          title: "Competition: Phone Holder",
          group: "Phone holder competition",
          short: "A two-week rapid exploration: a parametric phone holder carrying a representation of Mizzou, laser cut or 3D printed.",
          cover: "/work/digital-fabrication/fall-2025/phone-holders/vinzonraffaele/cover.jpg",
          note: "A two-week rapid exploration. Each student designed a parametric phone holder in Grasshopper, finished it in Illustrator with a representation of Mizzou, fabricated it by laser cutting or 3D printing, and presented it on a single 11 × 17 in board.",
          files: [{ text: "Competition brief (PDF)", href: "/files/ARCHST4950_Fall2025_Phone-Holder_Brief.pdf" }],
        },
        {
          id: "client-project",
          nav: "Client Project",
          title: "Client Project: a parametric collection",
          group: "Client projects",
          short: "Parametric objects designed for real clients, professionals in architecture, interior design and textile and apparel.",
          cover: "/work/digital-fabrication/fall-2025/client-projects/murilloboris/cover.jpg",
          note: "The semester project. Each student worked with a client, a professional from architecture, interior design or textile and apparel, to define a functional or decorative object, modeled it parametrically in Grasshopper, and fabricated it by laser cutting or 3D printing. Part 1 covered design and parametric modeling; Part 2 covered fabrication, a poster and a process video.",
          files: [{ text: "Project brief (PDF)", href: "/files/ARCHST4950_Fall2025_Client-Project_Brief.pdf" }],
        },
      ],
    },
  ] as TermConfig[],
};
