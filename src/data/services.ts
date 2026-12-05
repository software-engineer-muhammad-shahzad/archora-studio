import type { ProcessStep, Service } from "@/types";

export const services: Service[] = [
  {
    id: "architectural-design",
    title: "Architectural Design",
    short: "Buildings conceived from landscape, light and use.",
    description:
      "From the first site walk to the final detail, we design buildings that respond to climate, context and the way people actually live. Every volume, opening and material is considered as part of a single, coherent idea.",
    deliverables: ["Site & feasibility studies", "Concept and schematic design", "Planning applications", "Construction documentation"],
  },
  {
    id: "interior-design",
    title: "Interior Design",
    short: "Calm, tactile interiors with a quiet point of view.",
    description:
      "We compose interiors through proportion, material and light — then furnish them with custom joinery and carefully sourced pieces so that every room feels resolved and effortless.",
    deliverables: ["Interior architecture", "Material & colour palettes", "Custom joinery and furniture", "Lighting design"],
  },
  {
    id: "residential-design",
    title: "Residential Design",
    short: "Homes shaped around rituals, families and landscape.",
    description:
      "Private houses, apartments and retreats designed from the inside out. We listen closely, then translate your daily rituals into spaces that are generous, durable and quietly luxurious.",
    deliverables: ["New-build houses", "Apartments & penthouses", "Guest houses & retreats", "Landscape integration"],
  },
  {
    id: "commercial-design",
    title: "Commercial Design",
    short: "Workplaces and retail that strengthen a brand.",
    description:
      "Offices, showrooms and retail environments that express identity and improve how people work and shop — planned for flexibility, comfort and long-term performance.",
    deliverables: ["Workplace strategy", "Retail & showroom design", "Brand-led environments", "Fit-out coordination"],
  },
  {
    id: "space-planning",
    title: "Space Planning",
    short: "Clear layouts that make every square metre work harder.",
    description:
      "Rigorous planning that balances circulation, adjacency, privacy and light. We test multiple layouts early, so the plan is confident before any design money is spent.",
    deliverables: ["Programme analysis", "Layout options & testing", "Circulation studies", "Furniture planning"],
  },
  {
    id: "3d-visualization",
    title: "3D Visualization",
    short: "See the atmosphere before a single brick is laid.",
    description:
      "Photorealistic renders, walkthroughs and material boards that communicate the intent of a design with precision — helping you make decisions with confidence.",
    deliverables: ["Photorealistic stills", "Animated walkthroughs", "Virtual material boards", "Planning visuals"],
  },
  {
    id: "renovation-remodeling",
    title: "Renovation & Remodeling",
    short: "Respectful transformation of existing buildings.",
    description:
      "We reveal the best of what already exists and rework the rest — extending, reorganising and upgrading buildings with sensitivity to their history and a clear eye on performance.",
    deliverables: ["Heritage & condition surveys", "Extensions & reconfiguration", "Energy-efficiency upgrades", "Phased works planning"],
  },
  {
    id: "design-consultation",
    title: "Design Consultation",
    short: "Expert guidance at any stage of your project.",
    description:
      "A focused, advisory engagement for owners and developers: site appraisal, design review, budget sense-checks and contractor selection — so you start well and avoid costly mistakes.",
    deliverables: ["Site & brief appraisal", "Design reviews", "Budget & programme advice", "Contractor selection support"],
  },
];

export const processSteps: ProcessStep[] = [
  { number: "01", title: "Discovery & Consultation", description: "We begin by listening — your goals, site, budget and the way you want to live or work. A thorough brief becomes the foundation of everything." },
  { number: "02", title: "Concept Development", description: "Sketches, models and moodboards explore bold, considered ideas. We refine together until a single, clear concept emerges." },
  { number: "03", title: "Design & Visualization", description: "The concept is developed into detailed drawings, materials and immersive 3D visuals so you can experience the design before it exists." },
  { number: "04", title: "Planning & Execution", description: "We coordinate consultants, approvals and contractors, and remain on site to protect the design intent through construction." },
  { number: "05", title: "Final Delivery", description: "Careful snagging, styling and handover. We deliver a finished space that is ready to be lived in — and to age beautifully." },
];
