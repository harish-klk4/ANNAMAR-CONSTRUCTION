export type ProjectCategory = "Residential" | "Commercial" | "Interior" | "Renovation";

export interface ServiceItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  structuralFocus: string;
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
}

export interface DemoProject {
  id: string;
  slug: string;
  index: string;
  name: string;
  category: ProjectCategory;
  location: string;
  completionYear: string;
  isDemo: true;
  summary: string;
  description: string;
  materials: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  detail: string;
  deliverable: string;
}

export const SITE_META = {
  brandName: "ANNAMAR CONSTRUCTION",
  shortName: "Annamar",
  tagline: "Building Trust. Creating Landmarks.",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://annamarconstruction.example",
  defaultTitle: "Annamar Construction | Architectural & Building Construction Services",
  defaultDescription:
    "Annamar Construction transforms architectural visions into enduring residential and commercial spaces through quality construction, structural engineering, and reliable execution.",
  ogImage: "/images/og-annamar.webp",
  verificationNotice:
    "Content & scope structure prepared for Annamar Construction. Service confirmations, office coordinates, and completed portfolio records will be updated upon owner verification.",
};

export const CONTACT_CONFIG = {
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  phonePlaceholder: "Phone Number — Pending Owner Configuration",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  emailPlaceholder: "Email Address — Pending Owner Configuration",
  address: process.env.NEXT_PUBLIC_OFFICE_ADDRESS || "",
  addressPlaceholder: "Office Address — Pending Location Confirmation",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
  mapsEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || "",
};

export const NAV_LINKS = [
  { label: "HOME", href: "/#hero", pageHref: "/" },
  { label: "ABOUT", href: "/#about", pageHref: "/about" },
  { label: "SERVICES", href: "/#services", pageHref: "/services" },
  { label: "PROJECTS", href: "/#projects", pageHref: "/projects" },
  { label: "PROCESS", href: "/#process", pageHref: "/#process" },
  { label: "CONTACT", href: "/#contact", pageHref: "/contact" },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "residential-construction",
    slug: "residential-construction",
    index: "01",
    title: "Residential Construction",
    shortTitle: "Residential",
    summary:
      "Custom private residences and bespoke house construction executed with disciplined structural integrity and refined material finishes.",
    description:
      "Every private residence is built around site topography, daylight orientation, and enduring structural performance. From foundation engineering through architectural concrete, masonry, glazing, and fine interior finishes, residential builds are coordinated to protect design intent and long-term durability.",
    deliverables: [
      "Custom villas and contemporary private homes",
      "Site preparation, excavation, and foundation works",
      "Architectural concrete, masonry, and envelope sealing",
      "MEP coordination and exterior landscaping integration",
    ],
    structuralFocus: "Monolithic slabs, thermal envelope continuity, and acoustic isolation.",
    image: "/images/service-residential.webp",
    imageAlt:
      "Contemporary residential construction villa with cantilevered concrete roof slab and floor-to-ceiling glazing",
    seoTitle: "Residential Construction & Custom House Construction | Annamar Construction",
    seoDescription:
      "Explore residential construction and custom house construction services structured for quality craftsmanship, structural precision, and dependable delivery.",
  },
  {
    id: "commercial-construction",
    slug: "commercial-construction",
    index: "02",
    title: "Commercial Construction",
    shortTitle: "Commercial",
    summary:
      "Purpose-built commercial spaces, offices, and boutique developments engineered for operational clarity, safety, and architectural presence.",
    description:
      "Commercial environments demand coordinated scheduling, code-compliant structural systems, and durable high-traffic finishes. We structure commercial execution around clear milestones, transparent cost tracking, and tight coordination between architectural, structural, and building services consultants.",
    deliverables: [
      "Boutique office headquarters and studio buildings",
      "Retail showrooms and mixed-use commercial spaces",
      "Curtain wall glazing and architectural facade systems",
      "Fire, life-safety, and high-efficiency MEP integration",
    ],
    structuralFocus: "Long-span framing, curtain-wall tolerances, and code-compliant circulation.",
    image: "/images/service-commercial.webp",
    imageAlt:
      "Modern commercial construction building with anodized bronze vertical louvers and glazed double-height lobby",
    seoTitle: "Commercial Construction & Building Services | Annamar Construction",
    seoDescription:
      "Commercial construction solutions delivering architectural facades, structural reliability, and disciplined project coordination for modern business spaces.",
  },
  {
    id: "architectural-design",
    slug: "architectural-design",
    index: "03",
    title: "Architectural Design",
    shortTitle: "Architecture",
    summary:
      "Spatial planning, massing studies, and construction-ready architectural documentation balancing proportion, daylight, and constructability.",
    description:
      "Strong construction begins with resolved architecture. Our architectural design workflow bridges conceptual massing and site-responsive spatial layouts with detailed working drawings, material specifications, and buildability reviews before site mobilization begins.",
    deliverables: [
      "Site analysis, massing studies, and concept development",
      "Spatial planning and natural daylight optimization",
      "Detailed architectural working drawings and elevations",
      "Material palettes and exterior facade detailing",
    ],
    structuralFocus: "Proportionate spatial grids aligned seamlessly with structural column lines.",
    image: "/images/service-architecture.webp",
    imageAlt:
      "Minimalist architecture studio worktable with physical basswood and plaster scale model and drafting tools",
    seoTitle: "Architectural Design & Spatial Planning | Annamar Construction",
    seoDescription:
      "Architectural design services uniting spatial clarity, material restraint, and construction-ready detailing for residential and commercial projects.",
  },
  {
    id: "structural-engineering",
    slug: "structural-engineering",
    index: "04",
    title: "Structural Engineering",
    shortTitle: "Structural",
    summary:
      "Load-bearing analysis, reinforced concrete detailing, and steel framing engineering designed for safety, longevity, and clean architectural spans.",
    description:
      "Structural engineering translates bold architectural geometry into safe, buildable reality. From soil-informed foundation design to post-tensioned cantilevers, shear walls, and steel-concrete hybrid frames, every member is detailed for constructability and enduring performance.",
    deliverables: [
      "Substructure and foundation engineering design",
      "Reinforced concrete and structural steel framing",
      "Cantilever, slab, and lateral-load system detailing",
      "Structural reinforcement schedules and site inspections",
    ],
    structuralFocus: "Balanced load paths, deflection control, and crisp exposed concrete tolerances.",
    image: "/images/service-structural.webp",
    imageAlt:
      "Exposed reinforced concrete colonnade and cantilevered structural soffit showing engineering precision",
    seoTitle: "Structural Engineering & Concrete Detailing | Annamar Construction",
    seoDescription:
      "Precision structural engineering covering foundations, reinforced concrete, steel frames, and load-bearing clarity for enduring buildings.",
  },
  {
    id: "interior-design-execution",
    slug: "interior-design-execution",
    index: "05",
    title: "Interior Design & Execution",
    shortTitle: "Interiors",
    summary:
      "Tailored architectural interiors, custom millwork, stone masonry, and integrated lighting executed with quiet material discipline.",
    description:
      "Interior architecture completes the spatial narrative established by the building shell. We coordinate spatial proportions, acoustic treatments, concealed lighting coves, honed stone surfaces, and custom joinery so every room feels cohesive and enduring.",
    deliverables: [
      "Interior spatial planning and bespoke material curation",
      "Custom architectural millwork, cabinetry, and paneling",
      "Natural stone, travertine, and seamless flooring installation",
      "Concealed architectural lighting and hardware specification",
    ],
    structuralFocus: "Flush shadow-gap junctions, integrated ceiling plenums, and acoustic comfort.",
    image: "/images/service-interior.webp",
    imageAlt:
      "Quiet luxury minimalist living space with honed travertine fireplace, fluted walnut paneling, and recessed cove lighting",
    seoTitle: "Interior Design & Execution | Annamar Construction",
    seoDescription:
      "Architectural interior design and turnkey interior execution featuring bespoke joinery, natural stone finishes, and integrated lighting.",
  },
  {
    id: "renovation-remodeling",
    slug: "renovation-remodeling",
    index: "06",
    title: "Renovation & Remodeling",
    shortTitle: "Renovation",
    summary:
      "Thoughtful structural alterations, adaptive reuse, and contemporary extensions that elevate existing residential and commercial properties.",
    description:
      "Transforming an existing structure requires careful assessment of load-bearing conditions, utility routing, and material compatibility. Whether reconfiguring interior layouts, reinforcing foundations, or adding contemporary steel-and-glass extensions, every intervention respects the building's integrity.",
    deliverables: [
      "Structural condition assessment and feasibility review",
      "Load-bearing modifications and spatial reconfiguration",
      "Contemporary architectural extensions and facade upgrades",
      "Complete building systems modernization",
    ],
    structuralFocus: "Seamless structural tie-ins between existing masonry and new steel or concrete frames.",
    image: "/images/service-renovation.webp",
    imageAlt:
      "Architectural adaptive reuse combining textured stone masonry with a new blackened steel and glass extension",
    seoTitle: "Renovation & Remodeling Contractors | Annamar Construction",
    seoDescription:
      "Structural renovation, adaptive reuse, and architectural remodeling services designed to revitalize residential and commercial spaces.",
  },
  {
    id: "project-planning-management",
    slug: "project-planning-management",
    index: "07",
    title: "Project Planning & Management",
    shortTitle: "Management",
    summary:
      "Disciplined scheduling, cost estimation, procurement coordination, and quality control keeping every build transparent and on track.",
    description:
      "Clear project management removes uncertainty from construction. Through structured BOQ estimation, milestone scheduling, contractor coordination, and documented site inspections, clients remain informed at every stage from pre-construction to handover.",
    deliverables: [
      "Preliminary budgeting, BOQ estimation, and value engineering",
      "Master construction scheduling and critical-path tracking",
      "Vendor qualification, procurement, and material submittals",
      "On-site quality assurance and progress reporting",
    ],
    structuralFocus: "Inspection hold points for reinforcement, concrete pours, waterproofing, and MEP testing.",
    image: "/images/service-planning.webp",
    imageAlt:
      "Architectural planning table showing structural section drawings, travertine core sample, concrete block, and bronze hardware",
    seoTitle: "Construction Project Planning & Management | Annamar Construction",
    seoDescription:
      "Professional construction project planning, cost estimation, scheduling, and site quality management for predictable building delivery.",
  },
  {
    id: "turnkey-construction",
    slug: "turnkey-construction",
    index: "08",
    title: "Turnkey Construction",
    shortTitle: "Turnkey",
    summary:
      "Single-point accountability from architectural concept and approvals through structural execution, interiors, and final commissioning.",
    description:
      "Turnkey construction unifies design coordination, engineering, procurement, and site execution under one accountable team. By eliminating fragmented handoffs between separate vendors, projects maintain consistent quality, clearer budgets, and cohesive architectural outcomes.",
    deliverables: [
      "Unified design-build coordination from concept to completion",
      "End-to-end civil, structural, MEP, and finishing works",
      "Single-point communication and milestone accountability",
      "Final testing, commissioning, and ready-to-occupy handover",
    ],
    structuralFocus: "Integrated workflow aligning architectural tolerances directly with field execution.",
    image: "/images/service-turnkey.webp",
    imageAlt:
      "Completed contemporary concrete and glass residence illuminated warmly at twilight ready for turnkey handover",
    seoTitle: "Turnkey Construction & Design-Build Contractors | Annamar Construction",
    seoDescription:
      "End-to-end turnkey construction services uniting design coordination, engineering, and craftsmanship under single-point project accountability.",
  },
];

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: "monolith-hillside-residence",
    slug: "monolith-hillside-residence",
    index: "01",
    name: "The Monolith Hillside Residence",
    category: "Residential",
    location: "Concept Demo — Elevated Ridge Plot",
    completionYear: "Concept Study",
    isDemo: true,
    summary:
      "A cantilevered board-formed concrete residence anchored into terraced stone retaining walls and framed around a serene reflecting pool.",
    description:
      "Developed as an illustrative residential construction study, this concept explores how deep post-tensioned concrete cantilevers can shelter expansive low-iron glazing while dry-stacked stone retaining walls step naturally with sloping terrain.",
    materials: [
      "Board-Formed Architectural Concrete",
      "Anodized Dark Bronze Fascia",
      "Low-Iron Triple Glazing",
      "Dry-Stacked Limestone",
    ],
    highlights: [
      "Deep cantilevered upper volume minimizing ground-floor footprint",
      "Thermal-break glazing assemblies framed in dark bronze aluminum",
      "Integrated storm drainage and terraced landscape retaining structure",
    ],
    image: "/images/project-monolith.webp",
    imageAlt:
      "Illustrative concept study of a cantilevered board-formed concrete hillside residence with terraced stone landscaping",
    seoTitle: "The Monolith Hillside Residence (Concept Study) | Annamar Construction",
    seoDescription:
      "Illustrative residential construction concept featuring cantilevered architectural concrete, terraced masonry, and precision glazing.",
  },
  {
    id: "atrium-commercial-gallery",
    slug: "atrium-commercial-gallery",
    index: "02",
    name: "Atelier Atrium Headquarters",
    category: "Commercial",
    location: "Concept Demo — Urban Commercial District",
    completionYear: "Concept Study",
    isDemo: true,
    summary:
      "A double-height commercial atrium pairing monumental concrete colonnades with suspended bronze acoustic baffles and clerestory daylight.",
    description:
      "This commercial concept study demonstrates disciplined long-span structural framing, exposed architectural concrete columns, and acoustic ceiling engineering tailored for contemporary studios and corporate headquarters.",
    materials: [
      "Cast-in-Place Concrete Columns",
      "Brushed Bronze Acoustic Baffles",
      "Honed Roman Travertine",
      "Blackened Structural Steel",
    ],
    highlights: [
      "Double-height column grid supporting unobstructed exhibition and studio floors",
      "Clerestory roof monitors delivering balanced north-facing daylight",
      "Concealed linear MEP distribution integrated within ceiling coffers",
    ],
    image: "/images/project-atrium.webp",
    imageAlt:
      "Illustrative commercial atrium concept with monumental concrete columns, suspended bronze acoustic baffles, and clerestory daylight",
    seoTitle: "Atelier Atrium Headquarters (Concept Study) | Annamar Construction",
    seoDescription:
      "Illustrative commercial construction concept showcasing double-height concrete structure, acoustic bronze detailing, and daylight engineering.",
  },
  {
    id: "courtyard-travertine-pavilion",
    slug: "courtyard-travertine-pavilion",
    index: "03",
    name: "Courtyard Travertine Pavilion",
    category: "Interior",
    location: "Concept Demo — Private Courtyard Estate",
    completionYear: "Concept Study",
    isDemo: true,
    summary:
      "An inward-looking interior pavilion built around honed travertine colonnades, warm oak ceiling soffits, and seamless indoor-outdoor thresholds.",
    description:
      "Conceived as a quiet study in interior architecture and fine execution, the pavilion pairs flush travertine slab paving with precision walnut and oak millwork to create serene, light-filled living spaces.",
    materials: [
      "Honed Vein-Cut Travertine",
      "Quarter-Sawn White Oak Soffit",
      "Architectural Plaster",
      "Slim-Profile Bronze Sliders",
    ],
    highlights: [
      "Zero-threshold flush stone transitions between interior lounge and courtyard",
      "Recessed linear architectural lighting integrated into timber ceiling planes",
      "Custom shadow-gap wall details with concealed door frames",
    ],
    image: "/images/project-courtyard.webp",
    imageAlt:
      "Illustrative interior courtyard pavilion concept with honed travertine colonnade and warm oak timber soffit",
    seoTitle: "Courtyard Travertine Pavilion (Concept Study) | Annamar Construction",
    seoDescription:
      "Illustrative interior design and execution concept blending travertine stone masonry, timber soffits, and minimalist courtyard architecture.",
  },
  {
    id: "heritage-stone-extension",
    slug: "heritage-stone-extension",
    index: "04",
    name: "Heritage Masonry Extension",
    category: "Renovation",
    location: "Concept Demo — Historic Urban Plot",
    completionYear: "Concept Study",
    isDemo: true,
    summary:
      "Adaptive reuse pairing preserved load-bearing stone masonry with a crisp blackened steel and structural glass contemporary wing.",
    description:
      "This renovation concept study illustrates how structural engineering and sensitive craftsmanship allow historic stone fabric to coexist cleanly with modern thermal envelopes and minimalist steel framing.",
    materials: [
      "Restored Fieldstone Masonry",
      "Blackened Wide-Flange Steel",
      "Structural Low-Iron Glass",
      "Honed Basalt Paving",
    ],
    highlights: [
      "Independent steel portal frame minimizing load on historic stone walls",
      "Precision glass shadow-joint connecting old masonry to new structure",
      "Full thermal, acoustic, and waterproofing envelope modernization",
    ],
    image: "/images/project-heritage.webp",
    imageAlt:
      "Illustrative renovation concept showing historic stone masonry joined cleanly to a blackened steel and glass extension",
    seoTitle: "Heritage Masonry Extension (Concept Study) | Annamar Construction",
    seoDescription:
      "Illustrative renovation and remodeling concept uniting preserved stone masonry with precision blackened steel and glass construction.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Consultation",
    description: "Understanding the client's requirements and vision.",
    detail:
      "We begin by listening closely to your spatial goals, functional brief, site constraints, and target budget framework before any drawing is initiated.",
    deliverable: "Project Brief & Site Feasibility Review",
  },
  {
    step: "02",
    title: "Planning & Design",
    description: "Developing the project plan and design direction.",
    detail:
      "Architectural layouts, 3D massing studies, structural concepts, and material palettes are aligned into a cohesive, buildable design direction.",
    deliverable: "Architectural Concept & Structural Direction",
  },
  {
    step: "03",
    title: "Estimation & Approval",
    description: "Preparing project estimates, specifications, and approvals.",
    detail:
      "Detailed quantities, material specifications, execution timelines, and regulatory submission packages are reviewed transparently prior to mobilization.",
    deliverable: "Cost Breakdown, Schedule & Sign-Off",
  },
  {
    step: "04",
    title: "Construction",
    description: "Executing construction with attention to quality and detail.",
    detail:
      "Experienced site supervision coordinates foundations, reinforced concrete, steelwork, MEP services, and architectural finishes to disciplined tolerances.",
    deliverable: "Structured Site Execution & Milestone Tracking",
  },
  {
    step: "05",
    title: "Quality Inspection",
    description: "Reviewing workmanship and project specifications.",
    detail:
      "Each structural and finishing phase undergoes systematic verification against engineering drawings, alignment tolerances, and material specifications.",
    deliverable: "Multi-Stage Technical & Finish Snag Audit",
  },
  {
    step: "06",
    title: "Project Handover",
    description: "Delivering the completed project to the client.",
    detail:
      "Final commissioning, walkthroughs, as-built documentation, and maintenance guidance ensure a confident transition into your completed space.",
    deliverable: "Commissioned Space & Documentation Pack",
  },
];

export const WHY_PILLARS = [
  {
    index: "01",
    title: "Quality-Focused Execution",
    description:
      "Every pour, joint, and finish is governed by disciplined site standards designed for structural longevity and architectural clarity.",
  },
  {
    index: "02",
    title: "Professional Project Management",
    description:
      "Structured scheduling, proactive trade coordination, and clear documentation keep complex builds organized from groundbreak to handover.",
  },
  {
    index: "03",
    title: "Attention to Detail",
    description:
      "From structural reinforcement cover to flush shadow gaps and stone miters, precision at micro scale defines the final architecture.",
  },
  {
    index: "04",
    title: "Transparent Communication",
    description:
      "Clear specifications, honest cost reporting, and regular milestone updates ensure clients always know where their project stands.",
  },
  {
    index: "05",
    title: "Reliable Construction Practices",
    description:
      "Methodical site safety, verified material sourcing, and engineering-led execution form the backbone of every structure we build.",
  },
  {
    index: "06",
    title: "Client-Focused Approach",
    description:
      "Decisions are guided by how the completed building will serve your daily life, business operations, and long-term vision.",
  },
];

export const SCROLL_SCENES = [
  {
    id: "scene-1",
    index: "01",
    phase: "SITE & CONTEXT",
    title: "Architectural Form in Daylight",
    description:
      "A contemporary concrete, glass, and dark bronze residence sits anchored on a stone plinth beside calm reflecting water and natural landscaping.",
  },
  {
    id: "scene-2",
    index: "02",
    phase: "SPATIAL APPROACH",
    title: "Cantilever, Proportion & Shadow",
    description:
      "As perspective draws closer, cantilevered overhangs, recessed glazing mullions, and natural stone textures establish quiet architectural weight.",
  },
  {
    id: "scene-3",
    index: "03",
    phase: "STRUCTURAL ANATOMY",
    title: "Foundations, Columns, Beams & Slabs",
    description:
      "Beneath the finished envelope lies disciplined engineering: deep foundation pads, reinforced concrete piers, primary beams, and structural floor plates.",
  },
  {
    id: "scene-4",
    index: "04",
    phase: "ENVELOPE COMPLETION",
    title: "Precision Enclosure & Materiality",
    description:
      "Board-formed concrete planes, brushed bronze fascia, and thermal-break glazing converge into a resilient, weather-tight modern landmark.",
  },
  {
    id: "scene-5",
    index: "05",
    phase: "INTERIOR VOLUME",
    title: "Crafted Living Within",
    description:
      "Stepping inside reveals warm timber soffits, honed travertine walls, linear lighting, and uninterrupted visual flow toward the landscape.",
  },
  {
    id: "scene-6",
    index: "06",
    phase: "PORTFOLIO VISION",
    title: "A Collection of Architectural Studies",
    description:
      "From private residences and courtyard pavilions to commercial atriums and adaptive renovations, every typology demands tailored execution.",
  },
];
