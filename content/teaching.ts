export type Work = {
  project: string;
  students: string;
  term: string;
  /** Portfolio page spreads, from /img/<course>/page-N.jpg */
  pages?: number[];
  link?: { text: string; href: string };
  videos?: { src: string; cap: string }[];
  /** A detail page at /teaching/<course>/<slug>/ with the project's files */
  slug?: string;
  /** Folder under /work holding the project's files */
  folder?: string;
  /** Cover image: the round thumbnail in the student work table */
  cover?: string;
  /** One or two sentences for the table and the detail page */
  desc?: string;
  award?: string;
  /** Short name for sidebars and page links; defaults to the part of the title before a colon */
  short?: string;
  /** Sub-section within a semester, such as "Pocket Sensor Pod" */
  group?: string;
  /** The image to show first on the detail page, as a path inside the folder */
  lead?: string;
};

export type Institution = "University of Missouri" | "Bangladesh University of Engineering and Technology" | "Ahsanullah University of Science and Technology";

export type Course = {
  slug: string;
  code: string;
  title: string;
  terms: string;
  place: string;
  instructors: string;
  /** When I advised students rather than taught the course: shown as "Student advisor" */
  advisor?: string;
  institution: Institution;
  cover: string;
  short: string;
  summary: string[];
  deliverables: string[];
  prerequisites: string;
  work: Work[];
  /** A sentence under each sub-section heading */
  groupNotes?: Record<string, string>;
  /** A handout or brief linked beside each sub-section heading */
  groupFiles?: Record<string, { text: string; href: string }[]>;
};

export const philosophy = {
  lead: "My goal is to develop students as designers who think with evidence, who build skills step by step, ground every idea in making and measuring, and learn in a class where they feel supported.",
  points: [
    ["Learning with others", "Following situated learning, I treat learning as participation in shared work. Students learn from peers in pin-ups and group projects, and from people outside the discipline, such as the engineering teams who build sensors with my fabrication students."],
    ["Building complexity in stages", "Following cognitive apprenticeship, I first model a skill, then coach students as they practice it, and then step back as they work on their own. In Digital Fabrication, students start with a pet house, enter a design competition, and end with a client project. My studios move from charcoal studies of a single space to a 3D scale-up, and only then to a full project such as a library."],
    ["Making and measuring", "Sketches, models and coding basics come first, because these slower methods teach students to see. Only then do I bring in AI, under direct instruction, with every use cited and every prediction discussed for uncertainty and ethics."],
  ],
  questions: [
    "What is the one idea I want students to leave with?",
    "How does this idea connect to something they can build, measure, or observe?",
    "Am I giving students enough context to see why this matters, without giving them more than they can use yet?",
  ],
};

export const shortName = (w: Work) => w.short ?? w.project.split(":")[0];

export const courses: Course[] = [
  {
    slug: "data-driven-design",
    code: "ARCHST 4325RI / 7325",
    title: "Data-driven Design",
    terms: "Spring 2026",
    place: "University of Missouri",
    instructors: "Jayedi Aman",
    institution: "University of Missouri",
    cover: "/img/covers/data-driven-design.jpg",
    short: "A research-intensive, AI-integrated course: simulation, Python and machine learning, ending in team research posters.",
    summary: [
      "A cross-listed course: ARCHST 4325RI, a research-intensive (RI) course for undergraduates at Mizzou, is taught together with ARCHST 7325 for graduate students. Data-driven Design teaches students to ask and answer building performance questions with data, simulation and AI. The course moves from small to large. Students begin with a short recap of climate and passive design, then simulate energy and daylight for a single building in Rhino and Grasshopper. They scale up to city blocks with urban modeling, then add environmental APIs, Python notebooks and machine learning prediction.",
      "The second half of the semester is team research. Each team frames a question, builds a reproducible workflow, and presents a poster at Show Me Research Week, with doctoral students also preparing a conference-ready paper. Students train machine learning models to predict energy use, comfort and daylight, and use generative AI as a research aid only in assigned tasks, citing each use. Each prediction exercise ends with a short discussion of uncertainty and ethics.",
    ],
    deliverables: [
      "Energy and daylight simulation of a single building (Rhino, Grasshopper, Ladybug Tools)",
      "Urban block model with environmental data from APIs",
      "Python notebook with a trained prediction model",
      "Team research poster for Show Me Research Week; a conference-ready paper for doctoral students",
    ],
    prerequisites: "No prior coding is required. Basic 3D modeling is helpful.",
    work: [
      { slug: "bio-digital-construction", folder: "data-driven-design/spring-2026/bio-digital-construction", cover: "/work/data-driven-design/spring-2026/bio-digital-construction/cover.jpg", term: "Spring 2026",
        project: "Bio-Digital Construction: a mycelium cultivation tube and parametric design system",
        students: "Lancing Moore, Janelle Godwyll, Nate McCann, Neveah Neal, Bishop Lamm, Lani Redecker",
        desc: "Parametric tools for 3D-printable and castable objects made with mycelium-enhanced bioplastics, centered on a cultivation tube whose size, profile and lattice respond to the growing needs of five edible mushroom species. Structure was tested in Karamba and Octopus.",
        award: "Research Award, Applied Design category, Show Me Research Week 2026" },
      { slug: "three-by-three", folder: "data-driven-design/spring-2026/three-by-three", cover: "/work/data-driven-design/spring-2026/three-by-three/cover.jpg", term: "Spring 2026",
        project: "Three by Three: thermal comfort and daylight in small homes",
        students: "Dani Jennings, Gail Bray, Andrew Bush",
        desc: "Tests north and south window-to-wall ratios and shading depth on three single-family homes in three climates, Minneapolis, Phoenix and Miami, to find the configurations that balance thermal comfort with spatial daylight autonomy." },
      { slug: "rec-hvac-sim", folder: "data-driven-design/spring-2026/rec-hvac-sim", cover: "/work/data-driven-design/spring-2026/rec-hvac-sim/cover.jpg", term: "Spring 2026",
        project: "Rec HVAC Sim: occupancy-driven HVAC in a fitness center",
        students: "Aubry Boulware, Abigail Hillman",
        desc: "EnergyPlus simulations of the Mizzou Student Recreation Center, driven by two years of hourly occupancy counts, compare an always-on HVAC schedule with an occupancy-driven one and check comfort against ASHRAE 55.",
        link: { text: "Became RecTwin", href: "/projects/rectwin/" } },
      { slug: "rec-daylighting", short: "Rec Daylighting", folder: "data-driven-design/spring-2026/rec-daylighting", cover: "/work/data-driven-design/spring-2026/rec-daylighting/cover.jpg", term: "Spring 2026",
        project: "Daylighting optimization for a recreational facility",
        students: "Elly Limas",
        desc: "Compares occupancy-based, daylight-based and combined lighting controls for the Cardio Gallery, Weight Room and North Courts of MizzouRec, using hourly occupancy and simulated illuminance." },
      { slug: "old-walls-new-light", folder: "data-driven-design/spring-2026/old-walls-new-light", cover: "/work/data-driven-design/spring-2026/old-walls-new-light/cover.jpg", term: "Spring 2026",
        project: "Old Walls, New Light: daylighting retrofits in historic masonry buildings",
        students: "Joshua Amelunke",
        desc: "500 facade retrofit iterations on a 1930s masonry storefront, simulated in Ladybug Tools, show which window sizes and distributions raise spatial daylight autonomy while keeping energy use near the benchmark.",
        award: "Research Award, Applied Design category, Show Me Research Week 2026" },
      { slug: "energy-aware-cbm", folder: "data-driven-design/spring-2026/energy-aware-cbm", cover: "/work/data-driven-design/spring-2026/energy-aware-cbm/cover.jpg", term: "Spring 2026",
        project: "Energy-Aware CBM: condition-based maintenance that counts energy",
        students: "T.J. Owens",
        desc: "200 parametric simulations of a Navy administrative building at Point Mugu, California compare Department of Defense condition-based maintenance with a strategy that adds the annual energy penalty of degraded systems, judged by savings-to-investment ratio over 50 years." },
      { slug: "shelter-cluster", lead: "04_Figures/Poster-Report/id1_1.png", folder: "data-driven-design/spring-2026/shelter-cluster", cover: "/work/data-driven-design/spring-2026/shelter-cluster/cover.jpg", term: "Spring 2026",
        project: "Shelter Cluster: form and performance in two informal settlements",
        students: "Anindita Laz Banti, Jaime Rodriguez",
        desc: "A hybrid simulation and machine learning framework tests how density, height, window size and orientation drive energy use, daylight and comfort in a Rohingya refugee camp in Bangladesh and an informal settlement in Peru. Accepted at SiGraDi 2026." },
      { slug: "mizzouing-twin", folder: "data-driven-design/spring-2026/mizzouing-twin", cover: "/work/data-driven-design/spring-2026/mizzouing-twin/cover.jpg", term: "Spring 2026",
        project: "Mizzouing Twin: an ML-enhanced digital twin for housing affordability",
        students: "Md Obidul Haque",
        desc: "A digital twin of Hawthorne Apartments near campus generates hourly EnergyPlus schedules for 10 units and trains five models to predict cooling, heating and lighting, linking wasted HVAC energy to what graduate students pay to live close to campus." },
      { slug: "interactive-moo", short: "Interactive MOO", folder: "data-driven-design/spring-2026/interactive-moo", cover: "/work/data-driven-design/spring-2026/interactive-moo/cover.jpg", term: "Spring 2026",
        project: "Interactive multi-objective optimization with deep learning",
        students: "Meftah Uddin",
        link: { text: "Became a research paper", href: "/projects/multi-objective-optimization/" },
        desc: "A neural network surrogate trained on 600 EnergyPlus runs replaces simulation inside NSGA-III, so a web dashboard can return Pareto-optimal designs for energy use, peak heating and daylight in one to three minutes. Written with Sanjeev Khanna." },
    ],
  },
  {
    slug: "sustainable-technologies",
    code: "ARCHST 4323 / 7323",
    title: "Sustainable Technologies and Systems",
    terms: "Fall 2025 – Fall 2026",
    place: "244 Stanley Hall, University of Missouri",
    instructors: "Jayedi Aman",
    institution: "University of Missouri",
    cover: "/img/covers/sustainable-technologies.jpg",
    short: "Building science one system at a time: envelopes, a simulation game, daylight by hand, then whole-building massing.",
    summary: [
      "A cross-listed course: ARCHST 4323 for undergraduates is taught together with ARCHST 7323 for graduate students. Sustainable Technologies and Systems introduces building science and sustainable design to architecture and interior design students. Using LEED and the AIA 2030 Commitment as frameworks, students study climate, envelopes, HVAC, daylighting and carbon. Many arrive with little technical background, so the course builds understanding one system at a time instead of all at once.",
      "The sequence follows how performance is learned. Students first study the insulation of a single wall for a chosen climate. They then play the Green Building Design Studio, a simulation game I co-developed for an NSF middle school curriculum, sketching their predictions before play and revising them after. They sketch daylight by hand before they simulate it. Only then do they model a whole building in Autodesk Forma and Insight 360, in team projects. Pin-ups let them see how peers solved the same problem.",
    ],
    deliverables: [
      "Classwork 1: building envelope and R-value boards for a chosen US climate zone",
      "Assignment 2: simulation game, with pre- and post-game sketches",
      "Classwork 2: daylighting by hand, in plan and section",
      "Semester project: performance-driven massing in Forma, Revit and Insight 360, original against revised",
    ],
    prerequisites: "None. Open to architecture and interior design students.",
    work: [
      { project: "Classwork 1 and Assignment 2: envelopes across climate zones; the simulation game", students: "Class of Fall 2025", term: "Fall 2025", pages: [85, 86] },
      { project: "Classwork 2: daylighting by hand", students: "Class of Fall 2025", term: "Fall 2025", pages: [87] },
      { project: "Semester project: performance-driven massing", students: "Student teams", term: "Fall 2025", pages: [88] },
    ],
  },
  {
    slug: "digital-fabrication",
    code: "ARCHST 4950 / 7950",
    title: "Parametric Design and Digital Fabrication",
    terms: "Fall 2025 – Fall 2026",
    place: "TEAL Lab + FabLab, University of Missouri",
    instructors: "Debora Verniz, Jayedi Aman",
    institution: "University of Missouri",
    cover: "/img/covers/digital-fabrication.jpg",
    short: "Grasshopper, laser cutting and 3D printing, from a guided pet house to a project for a real client.",
    summary: [
      "A cross-listed course: ARCHST 4950 for undergraduates is taught together with ARCHST 7950 for graduate students. Parametric Design and Digital Fabrication introduces computational design and digital fabrication as part of the architectural design process. Students learn visual programming and parametric modeling in Rhino and Grasshopper, then fabricate their work with laser cutting and 3D printing.",
      "The course follows a staged sequence. Students begin with a guided pet house while I model most of the work, move on to small parametric objects and peer competitions, such as phone holders and coasters, and end with a project for a real client. My support fades at each step as students take on more of the design. In Fall 2026, the client project became a cross-course collaboration with the INFOTC 4980 Senior Capstone in Information Technology: the Pocket Sensor Pod.",
    ],
    deliverables: [
      "Pet house (guided)",
      "Small parametric object: phone holder",
      "Coaster competition, judged during Mizzou homecoming",
      "Client project, presented to the client",
      "Fall 2026: sensor pod enclosure and carry concept, co-designed with an engineering team",
    ],
    prerequisites: "Basic Rhino. No Grasshopper experience required.",
    groupNotes: {
      "Pocket Sensor Pod": "The client project of Fall 2026, built with INFOTC 4980 Senior Capstone teams: each pair designed, printed and assembled a carried enclosure for a Raspberry Pi sensor kit.",
      "Business card holder competition": "The first-half competition of Fall 2026: each student designed a parametric business card and a holder for it in Grasshopper, then laser cut or 3D printed both.",
      "Phone holder competition": "The first-half competition of Fall 2025: a parametric phone holder designed in Grasshopper and fabricated by laser cutting or 3D printing, presented on a single board.",
    },
    groupFiles: {
      "Pocket Sensor Pod": [{ text: "Pod intro handout (PDF)", href: "/files/teaching/ARCHST4950_Fall2026_Pocket-Sensor-Pod_Intro.pdf" }],
      "Business card holder competition": [{ text: "Competition brief (PDF)", href: "/files/teaching/ARCHST4950_Fall2026_Business-Card-Holder_Brief.pdf" }],
    },
    work: [
      { project: "Phone holders, portfolio board", group: "Phone holder competition", students: "Andrew Bush, Joshua Daly", term: "Fall 2025", pages: [90] },
      { slug: "phone-andrew-bush", group: "Phone holder competition", lead: "The-Glide-Poster.jpg", folder: "digital-fabrication/fall-2025/phone-holders/bushandrew", cover: "/work/digital-fabrication/fall-2025/phone-holders/bushandrew/cover.jpg", term: "Fall 2025",
        project: "The Glide", students: "Andrew Bush" },
      { slug: "phone-joshua-daly", group: "Phone holder competition", lead: "1759426184.795625.jpg", folder: "digital-fabrication/fall-2025/phone-holders/dalyjoshua", cover: "/work/digital-fabrication/fall-2025/phone-holders/dalyjoshua/cover.jpg", term: "Fall 2025",
        project: "Phone holder", students: "Joshua Daly" },
      { slug: "phone-allanah-jackson", group: "Phone holder competition", lead: "phone-holder-poster-1-preview.jpg", folder: "digital-fabrication/fall-2025/phone-holders/jacksonallanah", cover: "/work/digital-fabrication/fall-2025/phone-holders/jacksonallanah/cover.jpg", term: "Fall 2025",
        project: "Zou Holder", students: "Allanah Jackson" },
      { slug: "phone-dani-jennings", group: "Phone holder competition", lead: "Jennings_phone-holder-board-preview.jpg", folder: "digital-fabrication/fall-2025/phone-holders/jenningsdani", cover: "/work/digital-fabrication/fall-2025/phone-holders/jenningsdani/cover.jpg", term: "Fall 2025",
        project: "Back to Basics", students: "Dani Jennings" },
      { slug: "phone-lancing-moore", group: "Phone holder competition", lead: "POSTER_FINAL-preview-1.jpg", folder: "digital-fabrication/fall-2025/phone-holders/moorelancing", cover: "/work/digital-fabrication/fall-2025/phone-holders/moorelancing/cover.jpg", term: "Fall 2025",
        project: "Rotational Form", students: "Lancing Moore" },
      { slug: "phone-boris-murillo", group: "Phone holder competition", lead: "IMG_2885.jpg", folder: "digital-fabrication/fall-2025/phone-holders/murilloboris", cover: "/work/digital-fabrication/fall-2025/phone-holders/murilloboris/cover.jpg", term: "Fall 2025",
        project: "M Phone Holder", students: "Boris Murillo" },
      { slug: "phone-garrett-taylor", group: "Phone holder competition", lead: "poster_turn_in_garrett_02.jpg", folder: "digital-fabrication/fall-2025/phone-holders/taylorgarrett", cover: "/work/digital-fabrication/fall-2025/phone-holders/taylorgarrett/cover.jpg", term: "Fall 2025",
        project: "Pillar Point", students: "Garrett Taylor" },
      { slug: "phone-ashley-tunson", group: "Phone holder competition", lead: "30sec-video.jpg", folder: "digital-fabrication/fall-2025/phone-holders/tunsonashley", cover: "/work/digital-fabrication/fall-2025/phone-holders/tunsonashley/cover.jpg", term: "Fall 2025",
        project: "Tiger Keychain Phone Holder", students: "Ashley Tunson" },
      { slug: "phone-grace-vincent", group: "Phone holder competition", lead: "IMG_0098.jpg", folder: "digital-fabrication/fall-2025/phone-holders/vincentgrace", cover: "/work/digital-fabrication/fall-2025/phone-holders/vincentgrace/cover.jpg", term: "Fall 2025",
        project: "Phone holder", students: "Grace Vincent" },
      { slug: "phone-raffaele-vinzon", group: "Phone holder competition", lead: "IMG_6602.jpg", folder: "digital-fabrication/fall-2025/phone-holders/vinzonraffaele", cover: "/work/digital-fabrication/fall-2025/phone-holders/vinzonraffaele/cover.jpg", term: "Fall 2025",
        project: "The Striped Perch", students: "Raffaele Vinzon" },
      { group: "Coaster competition", project: "Coaster competition and phone holder", students: "Nora Shih, Ezra Stimac, Ben Hendricks, Lancing Moore", term: "Fall 2025", pages: [91] },
      { slug: "client-andrew-bush", group: "Client projects", lead: "Semester-Project-Poster.jpg", folder: "digital-fabrication/fall-2025/client-projects/bushandrew", cover: "/work/digital-fabrication/fall-2025/client-projects/bushandrew/cover.jpg", term: "Fall 2025",
        project: "Parametric Textile Host", students: "Andrew Bush",
        desc: "A Grasshopper script that generates organic, shell-like forms to suspend or support fabric, drawing on hanging sculptural lights and fiber art, for a client in Textile and Apparel Management." },
      { slug: "client-joshua-daly", group: "Client projects", lead: "keychain-poster-preview.jpg", folder: "digital-fabrication/fall-2025/client-projects/dalyjoshua", cover: "/work/digital-fabrication/fall-2025/client-projects/dalyjoshua/cover.jpg", term: "Fall 2025",
        project: "Ionic Column Keychains", students: "Joshua Daly",
        desc: "Laser-cut keychains for an ICAA Classical Workshop, each topped by an Ionic column whose one-inch base doubles as a small architectural scale, designed to be quick to mass-produce." },
      { slug: "client-allanah-jackson", group: "Client projects", lead: "PARAMETRICLAMPPOSTER-preview.jpg", folder: "digital-fabrication/fall-2025/client-projects/jacksonallanah", cover: "/work/digital-fabrication/fall-2025/client-projects/jacksonallanah/cover.jpg", term: "Fall 2025",
        project: "Parametric Lamp", students: "Allanah Jackson",
        desc: "Repeated panels twist along a central axis into an hourglass lamp; rotation, spacing and height are the parameters, and light passes through the open center." },
      { slug: "client-dani-jennings", group: "Client projects", lead: "JENNINGS_FINAL-POSTER_TRELLIS-preview.jpg", folder: "digital-fabrication/fall-2025/client-projects/jenningsdani", cover: "/work/digital-fabrication/fall-2025/client-projects/jenningsdani/cover.jpg", term: "Fall 2025",
        project: "Julie's Trellis", students: "Dani Jennings",
        desc: "A 3D-printed hexagonal trellis that hangs in a window so the client's pothos can climb, with a wave-shaped surface that keeps the vines from pressing against the glass." },
      { slug: "client-lancing-moore", group: "Client projects", lead: "combined_digital_fabrication_posters_test-preview-2.jpg", folder: "digital-fabrication/fall-2025/client-projects/moorelancing", cover: "/work/digital-fabrication/fall-2025/client-projects/moorelancing/cover.jpg", term: "Fall 2025",
        project: "Tying the Knot Between Form and Light", students: "Lancing Moore",
        desc: "Knot-shaped light forms generated in Grasshopper and varied to enclose, cover and gather light by adjusting segments, curve width and radius." },
      { slug: "client-boris-murillo", group: "Client projects", lead: "2025-12-16-Tabloid-fabrication-FINAL-preview.jpg", folder: "digital-fabrication/fall-2025/client-projects/murilloboris", cover: "/work/digital-fabrication/fall-2025/client-projects/murilloboris/cover.jpg", term: "Fall 2025",
        project: "Ar(More)", students: "Boris Murillo",
        desc: "A form of ballistic armor shaped for the female body, developed with a client in Textile and Apparel Management and 3D printed at desk scale." },
      { slug: "client-garrett-taylor", group: "Client projects", lead: "Final_Poster_Fab_Garrett_T_12_6-preview.jpg", folder: "digital-fabrication/fall-2025/client-projects/taylorgarrett", cover: "/work/digital-fabrication/fall-2025/client-projects/taylorgarrett/cover.jpg", term: "Fall 2025",
        project: "The Porcupine", students: "Garrett Taylor",
        desc: "A desk pencil holder styled as a porcupine: a laser-cut waffle lattice forms the body, and the pencils standing in the top become its quills." },
      { slug: "client-ashley-tunson", group: "Client projects", lead: "Tunson_Foam_12_9_25-preview.jpg", folder: "digital-fabrication/fall-2025/client-projects/tunsonashley", cover: "/work/digital-fabrication/fall-2025/client-projects/tunsonashley/cover.jpg", term: "Fall 2025",
        project: "The Parametric Pencil Holder", students: "Ashley Tunson",
        desc: "A simple, modern pencil holder whose height, wall thickness and number of sides are parameters, so it can adapt to different users." },
      { slug: "client-grace-vincent", group: "Client projects", lead: "FINAL-ASSIGNMENT.jpg", folder: "digital-fabrication/fall-2025/client-projects/vincentgrace", cover: "/work/digital-fabrication/fall-2025/client-projects/vincentgrace/cover.jpg", term: "Fall 2025",
        project: "Dodecahedron Lamp", students: "Grace Vincent",
        desc: "A lamp of 3D-printed pentagonal lattice panels assembled into a dodecahedron, shown in a process video from printing to the lit fixture." },
      { slug: "client-raffaele-vinzon", group: "Client projects", lead: "Flux-Reception-Desk.png", folder: "digital-fabrication/fall-2025/client-projects/vinzonraffaele", cover: "/work/digital-fabrication/fall-2025/client-projects/vinzonraffaele/cover.jpg", term: "Fall 2025",
        project: "Flux Reception Desk", students: "Raffaele Vinzon",
        desc: "A model reception desk built from sweeps and lofts through curved points to convey fluidity, designed for a cinema center in downtown Columbia." },
      { group: "Client projects", project: "Client projects: lamps, trellis, pen holder, keychain and more", students: "Austin Tinsley, Brandon Sfikas, Garrett Taylor, Dani Jennings, Joshua Daly, Emery Evans", term: "Fall 2025", pages: [92] },
      { group: "Client projects", project: "Informal Settlements (medal holder)", students: "Ben Hendricks, Milena Fischer", term: "Fall 2025", pages: [93], videos: [{ src: "/video/df-medal.mp4", cap: "Process video, Ben Hendricks and Milena Fischer." }] },
      { group: "Client projects", project: "Ar(More)", students: "Boris Murillo", term: "Fall 2025", pages: [94], videos: [{ src: "/video/df-armore.mp4", cap: "Process video, Boris Murillo." }] },
      { group: "Pocket Sensor Pod", project: "Pocket Sensor Pod, cross-course collaboration", students: "Student groups with INFOTC 4980 teams", term: "Fall 2026", pages: [95, 96], link: { text: "Research project", href: "/projects/pocket-sensor-pod/" } },
      { slug: "pod-01", group: "Pocket Sensor Pod", lead: "photos/IMG_9659.jpg", folder: "digital-fabrication/fall-2026/pod-01", cover: "/work/digital-fabrication/fall-2026/pod-01/cover.jpg", term: "Fall 2026",
        project: "Sensor pod 01: SPD",
        students: "Maddy Blust, Alyssa Hanenkratt",
        desc: "A layered box enclosure printed in rainbow filament, developed from hand sketches and tapered studies in Rhino, with the build documented in photos, process videos and a final video." },
      { slug: "pod-02", group: "Pocket Sensor Pod", lead: "pod_pictures/Pod-Picture.png", folder: "digital-fabrication/fall-2026/pod-02", cover: "/work/digital-fabrication/fall-2026/pod-02/cover.jpg", term: "Fall 2026",
        project: "Sensor pod 02: Eureka",
        students: "Erik Wagner, Ellery Miller",
        desc: "A two-part enclosure joined by a wire channel neck with a shock mount: the Raspberry Pi, battery and GPS sit in the lower pod, and the cameras and light sensor in the upper pod." },
      { slug: "pod-03", group: "Pocket Sensor Pod", lead: "pod_pictures/Pod-White-Background.jpg", folder: "digital-fabrication/fall-2026/pod-03", cover: "/work/digital-fabrication/fall-2026/pod-03/cover.jpg", term: "Fall 2026",
        project: "Sensor pod 03: Barbi Haus",
        students: "Chloe Harmon, Kaitlyn Nebe",
        desc: "A house-shaped pod in pink print and laser-cut acrylic, with a touchscreen to start and stop capture along a walking route." },
      { slug: "pod-04", group: "Pocket Sensor Pod", lead: "pod_pictures/Final-Pod-2.jpg", folder: "digital-fabrication/fall-2026/pod-04", cover: "/work/digital-fabrication/fall-2026/pod-04/cover.jpg", term: "Fall 2026",
        project: "Sensor pod 04: EWOK",
        students: "Braxton Barger, Ethan Jensen",
        desc: "A stacked pod of printed discs on a central tube: sensors mount to the discs, which open on latches for access." },
      { slug: "pod-05", group: "Pocket Sensor Pod", lead: "pod_pictures/IMG_1174.jpg", folder: "digital-fabrication/fall-2026/pod-05", cover: "/work/digital-fabrication/fall-2026/pod-05/cover.jpg", term: "Fall 2026",
        project: "Sensor pod 05: PIP-EN",
        students: "Md Obidul Haque, Michaela Beccastro",
        desc: "A character-like body in black and teal ABS, with the thermal camera, 360 camera and light sensor in its eyes and a front display to start data collection." },
      { slug: "pod-06", group: "Pocket Sensor Pod", lead: "pod_pictures/Pink-Raspberry-Camera-Enclosure.jpg", folder: "digital-fabrication/fall-2026/pod-06", cover: "/work/digital-fabrication/fall-2026/pod-06/cover.jpg", term: "Fall 2026",
        project: "Sensor pod 06: The Asakusa Sensor Pod",
        students: "Megan Branstetter, Ariel Jacobson",
        desc: "A four-piece pink enclosure with openings aligned to the ports, the 360 camera and the light sensor; data is stored on the Pi's SD card." },
      { slug: "card-braxton-barger", group: "Business card holder competition", lead: "Barger_BusinessBoard-1-preview-1.jpg", folder: "digital-fabrication/fall-2026/card-holders/bargerbraxton", cover: "/work/digital-fabrication/fall-2026/card-holders/bargerbraxton/cover.jpg", term: "Fall 2026",
        project: "Spiral & Stare", students: "Braxton Barger" },
      { slug: "card-michaela-beccastro", group: "Business card holder competition", lead: "Images-preview-1.jpg", folder: "digital-fabrication/fall-2026/card-holders/beccastromichaela", cover: "/work/digital-fabrication/fall-2026/card-holders/beccastromichaela/cover.jpg", term: "Fall 2026",
        project: "Business card holder", students: "Michaela Beccastro" },
      { slug: "card-maddy-blust", group: "Business card holder competition", lead: "IMG_5148.jpg", folder: "digital-fabrication/fall-2026/card-holders/blustmaddy", cover: "/work/digital-fabrication/fall-2026/card-holders/blustmaddy/cover.jpg", term: "Fall 2026",
        project: "WonderWall Emporium", students: "Maddy Blust" },
      { slug: "card-megan-branstetter", group: "Business card holder competition", lead: "ARCHST7950_BusinessCardAndHolder_Boards-preview-2.jpg", folder: "digital-fabrication/fall-2026/card-holders/branstettermegan", cover: "/work/digital-fabrication/fall-2026/card-holders/branstettermegan/cover.jpg", term: "Fall 2026",
        project: "Mosaic", students: "Megan Branstetter" },
      { slug: "card-alyssa-hanenkratt", group: "Business card holder competition", lead: "ASSIGNMENT-1-HANENKRATT-preview-1.jpg", folder: "digital-fabrication/fall-2026/card-holders/hanenkrattalyssa", cover: "/work/digital-fabrication/fall-2026/card-holders/hanenkrattalyssa/cover.jpg", term: "Fall 2026",
        project: "Tiger Fever", students: "Alyssa Hanenkratt" },
      { slug: "card-md-obidul-haque", group: "Business card holder competition", lead: "3c.-Main-3D-printed-design_Obidul.jpg", folder: "digital-fabrication/fall-2026/card-holders/haquemdobidul", cover: "/work/digital-fabrication/fall-2026/card-holders/haquemdobidul/cover.jpg", term: "Fall 2026",
        project: "Different Journeys, One Home", students: "Md Obidul Haque" },
      { slug: "card-chloe-harmon", group: "Business card holder competition", lead: "Harmon-Business-Card-Design.jpg", folder: "digital-fabrication/fall-2026/card-holders/harmonchloe", cover: "/work/digital-fabrication/fall-2026/card-holders/harmonchloe/cover.jpg", term: "Fall 2026",
        project: "Zoungle", students: "Chloe Harmon" },
      { slug: "card-ethan-jensen", group: "Business card holder competition", lead: "Parametric-Card_Holder-preview-2.jpg", folder: "digital-fabrication/fall-2026/card-holders/jensenethan", cover: "/work/digital-fabrication/fall-2026/card-holders/jensenethan/cover.jpg", term: "Fall 2026",
        project: "Parametric Card for Parametric Guests", students: "Ethan Jensen" },
      { slug: "card-ellery-miller", group: "Business card holder competition", lead: "Parametric_BisCardHOLDER_Final-preview.jpg", folder: "digital-fabrication/fall-2026/card-holders/millerellery", cover: "/work/digital-fabrication/fall-2026/card-holders/millerellery/cover.jpg", term: "Fall 2026",
        project: "Parallels", students: "Ellery Miller" },
      { slug: "card-kaitlyn-nebe", group: "Business card holder competition", lead: "FINAL-AFTER-PRINT.jpg", folder: "digital-fabrication/fall-2026/card-holders/nebekaitlyn", cover: "/work/digital-fabrication/fall-2026/card-holders/nebekaitlyn/cover.jpg", term: "Fall 2026",
        project: "Elevated Identity", students: "Kaitlyn Nebe" },
      { slug: "card-erik-wagner", group: "Business card holder competition", lead: "EW-Final-Parametric-Buisness-Card-Holder-Board-preview-1.jpg", folder: "digital-fabrication/fall-2026/card-holders/wagnererik", cover: "/work/digital-fabrication/fall-2026/card-holders/wagnererik/cover.jpg", term: "Fall 2026",
        project: "Tangent", students: "Erik Wagner" },
    ],
  },
  {
    slug: "studio-i",
    code: "Architecture Studio i",
    title: "Architecture Studio i",
    terms: "Fall 2021, Fall 2025",
    place: "236 Stanley Hall, University of Missouri",
    instructors: "Jayedi Aman",
    institution: "University of Missouri",
    cover: "/img/covers/studio-i.jpg",
    short: "Small structures drawn, modeled and tested in detail: a pavilion, a food cart, a live-work cabin.",
    summary: [
      "Architecture Studio i introduces design through small structures that students can draw, model and test in detail. Projects grow in scale and complexity across the semester, from a shelter pavilion for Peace Park, to a mobile food cart for fresh produce, to a live-work cabin near Rocheport, Missouri.",
      "Each project develops through sketches, orthographic drawings, axonometric views and physical models. In pin-ups, students see how peers answer the same brief and carry those lessons forward.",
    ],
    deliverables: [
      "Project 1: shelter assembly, a pavilion in Peace Park",
      "Project 2: food cart for fresh fruits and vegetables",
      "Project 3: live-work cabin in the woods",
      "For each: sketches, orthographic drawings, axonometrics and a physical model",
    ],
    prerequisites: "First design studio in the sequence.",
    work: [
      { project: "Shelter Assembly: Pavilion in Peace Park", students: "Joni Oswald", term: "Fall 2021", pages: [56, 57] },
      { project: "Food Cart for Fresh Fruits and Vegetables", students: "Miller Wagner", term: "Fall 2025", pages: [58, 59] },
      { project: "Food Cart for Fresh Fruits and Vegetables", students: "Pearl Zwingle", term: "Fall 2025", pages: [60, 61] },
      { project: "Live-Work Cabin in the Woods", students: "Sydney Flowers", term: "Fall 2021", pages: [62] },
    ],
  },
  {
    slug: "studio-ii",
    code: "ARCHST 3182",
    title: "Architecture Studio ii",
    terms: "Spring 2025 – Spring 2026",
    place: "236 Stanley Hall, University of Missouri",
    instructors: "Jayedi Aman, Debora Verniz, James Reittinger, Kate Stockton",
    institution: "University of Missouri",
    cover: "/img/covers/studio-ii.jpg",
    short: "From charcoal studies of a single space to the adaptive reuse of the Hall Theatre.",
    summary: [
      "Architecture Studio ii moves from small to large in stages. Students first study 2D composition through charcoal drawings of a single space, then scale that space into three dimensions through sketches and physical models, and only then take on a full building.",
      "The semester project is the adaptive reuse of the Hall Theatre in downtown Columbia, Missouri. Students fit a food hall and microapartment units into the existing building, resolving plans, sections, accessibility and structure while keeping the character of the historic theatre.",
    ],
    deliverables: [
      "2D composition in charcoal",
      "3D scale-up through sketches and physical models",
      "Adaptive reuse of the Hall Theatre: plans, sections, accessible unit layouts and renderings",
    ],
    prerequisites: "Architecture Studio i.",
    work: [
      { project: "Adaptive Reuse of Hall Theatre", students: "Joshua Daly", term: "Spring 2025", pages: [64] },
      { project: "Adaptive Reuse of Hall Theatre", students: "Erik Wagner", term: "Spring 2026", pages: [65, 66] },
    ],
  },
  {
    slug: "studio-iii",
    code: "ARCHST 4823",
    title: "Architecture Studio iii",
    terms: "Fall 2024 – Fall 2026",
    place: "236 Stanley Hall, University of Missouri",
    instructors: "Jayedi Aman, James Reittinger",
    institution: "University of Missouri",
    cover: "/img/covers/studio-iii.jpg",
    short: "A full public building, reached in stages: a magnet school, then the Hitt Street public library.",
    summary: [
      "Architecture Studio iii takes on a full public building, reached in stages. Students begin with 2D charcoal compositions and 3D studies of a single space. They then develop the building from site analysis and form studies to plans, sections, structure and rendered spaces.",
      "In Fall 2024 the brief was a magnet school, a public school organized around a specialized curriculum. In Fall 2026 it was a 20,000 SF public library on Hitt Street, begun from a single reading room and developed through group site studies, massing models and pin-ups.",
    ],
    deliverables: [
      "Constructed space: a reading room from a 2D cut-paper composition, at 1 inch to 1 foot, drawn in charcoal",
      "Site analysis and shared massing model",
      "Schematic design through design development: plans, sections, elevations, structure and rendered interiors",
    ],
    prerequisites: "Architecture Studio ii.",
    work: [
      { project: "Magnet School: The Turn School", students: "Andrew Bush", term: "Fall 2024", pages: [68, 69, 70, 71] },
      { project: "Library Room", students: "Megan Branstetter", term: "Fall 2026", pages: [72, 73, 74] },
      { project: "Hitt Street Public Library", students: "Madison Troesser", term: "Fall 2026", pages: [75, 76, 77, 78] },
    ],
  },
  {
    slug: "environmental-simulation",
    code: "ARCH 422",
    title: "Environmental Simulation",
    terms: "Spring 2021",
    place: "Department of Architecture, Bangladesh University of Engineering and Technology, Dhaka",
    instructors: "Md Ashikur Rahman Joarder, Gourab Kundu, Jayedi Aman",
    institution: "Bangladesh University of Engineering and Technology",
    cover: "/work/environmental-simulation/spring-2021/admin-building-retrofit/cover.jpg",
    short: "Daylight, energy, ventilation and comfort simulation on one real building, from a lux meter to multi-objective optimization.",
    summary: [
      "Environmental Simulation is a design support course for fourth-year architecture students at BUET. Students learn to judge an indoor environment with rules of thumb and simulation tools against national and international codes, including BNBC, IESNA, ASHRAE and LEED, and to tie the results back to design decisions. I co-taught the course with Professor Md Ashikur Rahman Joarder and Gourab Kundu.",
      "Each student works on one real building across the term. Exercises begin with measuring light in a room with a lux meter, then build a base model and a modified test case of the building. From there, students run daylight studies in ECOTECT, DAYSIM and Climate Studio, thermal and energy models for single and multiple zones, natural and hybrid ventilation, a path to net zero, and spatial thermal comfort. The term closes with iterative modeling and with single- and multi-objective optimization in Grasshopper.",
    ],
    deliverables: [
      "Light measurement with a lux meter, and base and modified 3D models of a real building",
      "Daylight simulation: ECOTECT, DAYSIM, and Climate Studio (illuminance, sDA, ASE, UDI, glare, LEED v4.1 report)",
      "Electric lighting design and full-building daylight analysis",
      "Energy use intensity: web-based tools, single-zone and multi-zone thermal models, natural and hybrid ventilation",
      "Path to net zero with PV, and spatial thermal comfort",
      "Iterative modeling with TT Toolbox, single-objective optimization with Galapagos, and multi-objective optimization with Octopus and Wallacei",
      "A compiled report with a conclusion for each exercise",
    ],
    prerequisites: "Level 4, Term 1 of the B.Arch. program.",
    work: [
      { slug: "admin-building-retrofit", short: "Admin Building retrofit", lead: "pages/page-012.jpg", folder: "environmental-simulation/spring-2021/admin-building-retrofit", cover: "/work/environmental-simulation/spring-2021/admin-building-retrofit/cover.jpg", term: "Spring 2021",
        project: "Admin Building, Department of Architecture: a facade retrofit tested by simulation",
        students: "Sanjana Kabir Anandi",
        desc: "A full term of simulation on the BUET architecture admin building. A modified facade with new window-to-wall ratios and shading is tested against the existing building for daylight, glare, energy use, ventilation and comfort, ending in a path to net zero and multi-objective optimization." },
    ],
  },
  {
    slug: "thesis-studio",
    code: "Thesis Architecture Studio",
    title: "Thesis Architecture Studio",
    terms: "2018",
    place: "Ahsanullah University of Science and Technology, Dhaka",
    instructors: "Sujaul Khan, M. M. Muktadir, Nujaba Binte Kabir",
    advisor: "Jayedi Aman",
    institution: "Ahsanullah University of Science and Technology",
    cover: "/img/covers/thesis-studio.jpg",
    short: "The final B.Arch. studio: land ports on the border, a civic centre and a cultural institute.",
    summary: [
      "The Thesis Architecture Studio is the final design studio of the five-year Bachelor of Architecture program at Ahsanullah University of Science and Technology in Dhaka. Each student selects a site and a public program, then carries the project through a full semester, from research and site analysis to program, form, structure and models.",
      "The projects respond to conditions in Bangladesh, from land ports on the Indian border to civic and cultural centers. I worked with each student to build the case for the project, then to test it through drawings and physical models at several scales, from the site to the structural detail.",
    ],
    deliverables: [
      "Research, site analysis and program",
      "Form and structure studies through physical models",
      "Final drawings and models at several scales",
    ],
    prerequisites: "Final year of the B.Arch. program.",
    work: [
      { project: "Sheola Landport at Beanibazar", students: "Nazia Tasneem Nisa", term: "2018", pages: [80] },
      { project: "Civic Centre at Hathazari, Chittagong", students: "Rahat Islam", term: "2018", pages: [81] },
      { project: "Institute of Bangladesh Udichi Shilpigosthi", students: "Sirajum Munira Antara", term: "2018", pages: [82] },
      { project: "Tamabil Landport at Sylhet", students: "Auli Hasan", term: "2018", pages: [83] },
    ],
  },
];
