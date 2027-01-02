// Studio-wide content. Everything here is editable — no build step needed.

export const site = {
  name: "Cutting Edge Century",
  legalName: "Cutting Edge Century LLC",
  tagline: "Designing Spaces. Building Experiences.",
  disciplines: "Architecture | Interior Design | Renovation | Design & Build",
  location: "Muscat, Sultanate of Oman",
  email: "cuttingedgecentury@gmail.com",
  instagram: "https://www.instagram.com/cutting_edge_century",
  instagramHandle: "@cutting_edge_century",
  mapEmbed:
    "https://maps.google.com/maps?q=Muscat%2C%20Oman&z=11&output=embed",
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Process", to: "/process" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" },
];

// The four disciplines shown on the homepage.
export const coreServices = [
  {
    number: "01",
    slug: "architecture-space-planning",
    title: "Architecture & Space Planning",
    short:
      "Architectural concepts, spatial planning, technical development and considered design solutions.",
    icon: "plan",
  },
  {
    number: "02",
    slug: "interior-design",
    title: "Interior Design",
    short:
      "Residential, commercial, retail and hospitality interiors designed around function, beauty and timelessness.",
    icon: "interior",
  },
  {
    number: "03",
    slug: "design-build",
    title: "Design & Build",
    short:
      "Integrated design and execution, coordinating every stage from first concept to final handover.",
    icon: "build",
  },
  {
    number: "04",
    slug: "project-management",
    title: "Project Management",
    short:
      "Professional coordination, quality control, technical supervision and reliable project delivery.",
    icon: "manage",
  },
];

export const services = [
  {
    number: "01",
    slug: "architecture-space-planning",
    title: "Architecture & Space Planning",
    short:
      "Architectural concepts, spatial planning, technical development and considered design solutions.",
    image: "/images/hero-villa.jpg",
    imageAlt:
      "White coastal villa above the sea with an infinity pool and landscaped terraces",
    intro: [
      "Architecture begins with a question: how should this place be lived in? We start with the site, the light, the climate and the daily rhythms of the people who will use it, then shape a building around those answers.",
      "Our studio develops each project from early massing studies through to technical drawings and site supervision — a single line of thinking from the first sketch to the last junction detail.",
    ],
    scope: [
      "Site analysis, feasibility and brief development",
      "Concept design, massing and spatial planning",
      "Materials, facade and detail design",
      "Technical drawings, specifications and authority submissions",
      "Consultant coordination and site supervision",
      "As-built documentation and handover",
    ],
    benefits: [
      "Spaces organised around real daily use, not floor-plan convention",
      "Climate-responsive design that reduces cooling loads",
      "One design language from exterior to interior",
    ],
    related: ["north-bay-villa", "sands-residence", "courtyard-office"],
  },
  {
    number: "02",
    slug: "interior-design",
    title: "Interior Design",
    short:
      "Residential, commercial, retail and hospitality interiors designed around function, beauty and timelessness.",
    image: "/images/proj-sands.jpg",
    imageAlt:
      "Formal living room with panelled walls, deep sofas and warm brass lighting",
    intro: [
      "An interior should feel inevitable — as though it could not have been arranged any other way. We work with proportion, daylight and a restrained material palette to reach that quietness.",
      "Every room is planned around how it is actually used: where the morning light lands, where people gather, where things are put down. Then the finishes, joinery, lighting and furniture are drawn to suit.",
    ],
    scope: [
      "Space planning and interior layouts",
      "Material, finish and colour palettes",
      "Custom joinery and millwork design",
      "Lighting design and specification",
      "Furniture, textile and accessory curation",
      "Styling and installation",
    ],
    benefits: [
      "Interiors that age gracefully instead of following a trend",
      "Detailed joinery drawings that reduce site surprises",
      "A palette chosen for the region's light and dust",
    ],
    related: ["sands-residence", "marble-house", "dune-pavilion"],
  },
  {
    number: "03",
    slug: "residential-design",
    title: "Residential Design",
    short:
      "Private villas and homes designed around family life, privacy and a sense of arrival.",
    image: "/images/proj-northbay.jpg",
    imageAlt: "White two-storey villa with a pool terrace opening to the sea",
    intro: [
      "A home carries more responsibility than any other building. It has to hold privacy and hospitality, shade and openness, ceremony and ordinary evenings — often in the same hour.",
      "We design villas and residences from the outside in and the inside out at the same time, so the plan, the facade and the interiors resolve as one idea.",
    ],
    scope: [
      "Villa and residence master planning",
      "Guest, family and service zoning",
      "Courtyards, terraces and shading strategy",
      "Interior architecture and joinery",
      "Landscape and pool coordination",
      "Furnishing and final styling",
    ],
    benefits: [
      "Privacy calibrated to the way the family actually lives",
      "Shaded outdoor rooms usable through the Omani year",
      "One studio accountable for design and delivery",
    ],
    related: ["north-bay-villa", "sands-residence", "marble-house"],
  },
  {
    number: "04",
    slug: "commercial-interior-design",
    title: "Commercial Interior Design",
    short:
      "Workplaces, clinics and commercial environments that balance brand, comfort and efficiency.",
    image: "/images/proj-meridian.jpg",
    imageAlt:
      "Double-height travertine lobby with sculptural stone reception desk",
    intro: [
      "Commercial interiors are judged in seconds and lived in for years. The first impression has to be clear, and the thousandth working day has to still feel calm.",
      "We design commercial spaces that carry a brand without shouting it — through material, light, acoustics and the sequence of arrival.",
    ],
    scope: [
      "Workplace strategy and space planning",
      "Reception, meeting and focus environments",
      "Brand-led material and lighting palettes",
      "Acoustic and services coordination",
      "FF&E specification and procurement support",
      "Phased delivery around live operations",
    ],
    benefits: [
      "Spaces that support focus as well as impression",
      "Durable materials specified for daily commercial wear",
      "Delivery planned around your operating hours",
    ],
    related: ["courtyard-office", "meridian-gallery", "atelier-boutique"],
  },
  {
    number: "05",
    slug: "renovation-fit-out",
    title: "Renovation & Fit-Out",
    short:
      "Sensitive renovation and precise fit-out of existing villas, apartments and commercial shells.",
    image: "/images/proj-marble.jpg",
    imageAlt: "Monolithic travertine kitchen island with walnut cabinetry",
    intro: [
      "Renovation is a discipline of constraints. Structure, services and neighbours all have opinions — and the design has to be better because of them, not in spite of them.",
      "We survey carefully, strip back what is not working, and rebuild the space with the same rigour we bring to new-build work.",
    ],
    scope: [
      "Condition surveys and measured drawings",
      "Layout restructuring and structural coordination",
      "MEP upgrades and services relocation",
      "Bespoke joinery and stonework",
      "Finishes, lighting and fixtures",
      "Site management and snagging",
    ],
    benefits: [
      "Existing structure used intelligently instead of demolished",
      "Clear sequencing that keeps the programme realistic",
      "Fit-out details resolved before work starts",
    ],
    related: ["marble-house", "atelier-boutique", "sands-residence"],
  },
  {
    number: "06",
    slug: "design-build",
    title: "Design & Build",
    short:
      "One team from concept to completion — design intent protected through execution.",
    image: "/images/proj-atelier.jpg",
    imageAlt: "Boutique retail interior with stone plinths and bronze rails",
    intro: [
      "The gap between a beautiful drawing and a well-built room is where most projects lose their quality. Design-build closes that gap by keeping design and construction under one responsibility.",
      "We coordinate consultants, trades and suppliers against a single set of drawings, with the designer on site through the critical stages.",
    ],
    scope: [
      "Single-contract design and construction",
      "Cost planning and value engineering",
      "Procurement of trades and materials",
      "Programme and site coordination",
      "Quality control and design supervision",
      "Handover, snagging and aftercare",
    ],
    benefits: [
      "Design intent carried through to the last detail",
      "Fewer handover gaps between designer and contractor",
      "One point of accountability for cost, time and quality",
    ],
    related: ["marble-house", "dune-pavilion", "atelier-boutique"],
  },
  {
    number: "07",
    slug: "landscape-design",
    title: "Landscape Design",
    short:
      "Courtyards, gardens and outdoor rooms shaped by shade, water and native planting.",
    image: "/images/proj-ghala.jpg",
    imageAlt:
      "Walled courtyard garden with stone paving, water channel and date palms",
    intro: [
      "In this climate the garden is not decoration — it is the room you use at dusk. Shade, water and planting are architectural materials, and we detail them that way.",
      "We design landscapes that sit calmly against the architecture: stone paving that matches the interior floor, walls that frame a view, planting that survives a Muscat summer.",
    ],
    scope: [
      "Courtyard and garden master planning",
      "Hard landscape, paving and water features",
      "Shading structures and pergolas",
      "Native and adaptive planting plans",
      "Irrigation and lighting coordination",
      "Pool and outdoor room design",
    ],
    benefits: [
      "Outdoor spaces usable for more of the year",
      "Planting selected for low water demand",
      "Landscape and architecture detailed as one",
    ],
    related: ["ghala-garden", "north-bay-villa", "dune-pavilion"],
  },
  {
    number: "08",
    slug: "project-management",
    title: "Project Management",
    short:
      "Professional coordination, quality control, technical supervision and project delivery.",
    image: "/images/proj-office.jpg",
    imageAlt: "Contemporary office interior with walnut table and oak slat wall",
    intro: [
      "Good projects are not only designed well — they are run well. Our project management service protects the programme, the budget and the standard of work on site.",
      "We coordinate consultants and contractors, review submittals, track cost and keep the client informed with clear, regular reporting.",
    ],
    scope: [
      "Programme and milestone planning",
      "Tender documentation and contractor selection",
      "Cost tracking and change control",
      "Site inspections and quality reporting",
      "Consultant and authority coordination",
      "Commissioning and close-out",
    ],
    benefits: [
      "Fewer surprises in cost and programme",
      "Documented quality checks at every stage",
      "A single, informed point of contact",
    ],
    related: ["meridian-gallery", "courtyard-office", "marble-house"],
  },
  {
    number: "09",
    slug: "exhibition-retail-space-design",
    title: "Exhibition & Retail Space Design",
    short:
      "Temporary and permanent environments that guide movement, attention and atmosphere.",
    image: "/images/detail-corridor.jpg",
    imageAlt:
      "Minimal stone corridor opening to a softly lit lounge with timber wall",
    intro: [
      "Retail and exhibition design is choreography. The visitor should know where to go, what to look at, and when to pause — without being told.",
      "We design stands, showrooms and gallery environments with precise lighting, robust materials and layouts that survive a busy opening week.",
    ],
    scope: [
      "Visitor journey and circulation planning",
      "Display, plinth and fixture design",
      "Lighting and atmosphere design",
      "Graphic and wayfinding coordination",
      "Fabrication drawings and detailing",
      "Installation and dismantling supervision",
    ],
    benefits: [
      "Layouts that guide attention naturally",
      "Fixtures designed for fast, repeatable installation",
      "Lighting detailed for the objects on display",
    ],
    related: ["cafe-restaurant-stand", "atelier-boutique", "meridian-gallery"],
  },
];

export const principles = [
  {
    title: "Context First",
    text: "Site, climate, culture and the client's own habits come before any formal idea.",
  },
  {
    title: "Intentional Design",
    text: "Every element earns its place. Nothing is added to fill a wall or follow a trend.",
  },
  {
    title: "Honest Materials",
    text: "Stone, timber, plaster and metal are used as themselves — never disguised.",
  },
  {
    title: "Lasting Value",
    text: "We design for the tenth year, not the opening photograph.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    short:
      "We listen, understand your vision, requirements, lifestyle and project objectives.",
    detail: [
      "Every project opens with a conversation and a site visit. We map how you live or work, what the building needs to do, and the constraints of plot, budget and authority approvals.",
      "The output is a written brief and a feasibility position: what is possible, what it will take, and where the real opportunities sit.",
    ],
    deliverables: ["Project brief", "Site and feasibility study", "Budget framework"],
  },
  {
    number: "02",
    title: "Design",
    short:
      "We develop concepts, spatial layouts, material selections and detailed design solutions.",
    detail: [
      "Concept design turns the brief into plan, section and atmosphere. We test options in parallel, then commit to one clear direction with the client.",
      "Materials, light and joinery are studied at the same time as the plan, so the design is coherent before technical work begins.",
    ],
    deliverables: ["Concept package", "Plans and sections", "Material palette"],
  },
  {
    number: "03",
    title: "Plan",
    short:
      "We refine technical details, coordinate drawings, specifications and project requirements.",
    detail: [
      "The design is resolved into buildable information: technical drawings, specifications, schedules and consultant coordination.",
      "This is where cost certainty is created. Details are drawn before they reach site, and the tender package is complete enough to compare like with like.",
    ],
    deliverables: ["Technical drawing set", "Specifications", "Tender package"],
  },
  {
    number: "04",
    title: "Build",
    short:
      "We coordinate execution, craftsmanship, materials and quality control.",
    detail: [
      "During construction we supervise the works against the drawings, review samples and mock-ups, and hold the standard on the details that matter.",
      "Progress, cost and quality are reported regularly, with decisions documented so nothing depends on memory.",
    ],
    deliverables: ["Site supervision", "Quality inspections", "Progress reporting"],
  },
  {
    number: "05",
    title: "Complete",
    short:
      "We deliver a carefully finished space, ready to be experienced and enjoyed.",
    detail: [
      "Handover is a process, not a date. We snag systematically, commission services, install furniture and styling, and walk the space with you.",
      "Aftercare continues after keys change hands: adjustments, touch-ups and guidance on caring for the materials.",
    ],
    deliverables: ["Snagging and close-out", "Styling and handover", "Aftercare"],
  },
];

// Placeholder testimonials — replace with approved client quotes when available.
export const testimonials = [
  {
    quote:
      "They understood the way our family actually lives before drawing a single wall. The house is calm, it works, and it still surprises us with light at the same hour every afternoon.",
    name: "Private client",
    project: "North Bay Villa",
    location: "Muscat, Oman",
  },
  {
    quote:
      "The detail drawings were so complete that the site team had almost nothing to interpret. That is why the finished room looks exactly like the render — better, in fact.",
    name: "Private client",
    project: "Sands Residence",
    location: "Qurum, Muscat",
  },
  {
    quote:
      "One studio, one standard, from the first sketch to the last light fitting. We opened on time and the space still feels considered a year later.",
    name: "Commercial client",
    project: "Atelier Boutique",
    location: "Muscat, Oman",
  },
];

export const faqs = [
  {
    q: "Where do you work?",
    a: "Our studio is based in Muscat and most of our work is in Oman. We also take on projects across the GCC and internationally where the scope and programme suit a remote design process with regular site visits.",
  },
  {
    q: "What does a first conversation involve?",
    a: "A short call or studio meeting to understand the site, the brief and the budget range, followed by a written proposal setting out scope, stages, deliverables and fees. There is no charge for that first conversation.",
  },
  {
    q: "Can you take a project from design through construction?",
    a: "Yes. Design-build is one of our core services: design, procurement and execution sit under one responsibility, with the designer on site through the critical stages. We also work alongside a client's own contractor when preferred.",
  },
  {
    q: "How long does a villa project take?",
    a: "A typical private villa runs twelve to eighteen months from appointment to handover, depending on scale, authority approvals and procurement. Interior-only projects usually run four to eight months.",
  },
  {
    q: "Do you handle authority approvals?",
    a: "We prepare and coordinate submission drawings and liaise with the relevant authorities and consultants as part of the technical stage. Approval timelines sit with the authorities and are tracked in the programme.",
  },
  {
    q: "Do you work with existing buildings?",
    a: "Often. Renovation and fit-out is a significant part of the studio's work — from single-room interventions to full villa restructurings and commercial shells.",
  },
];
