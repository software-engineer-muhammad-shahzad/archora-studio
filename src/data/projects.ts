import type { Project } from "@/types";

/** DEMONSTRATION CONTENT — fictional projects with generated placeholder imagery. */
const p = (x: Omit<Project, "published">): Project => ({ ...x, published: true });

export const seedProjects: Project[] = [
  p({
    id: "p1", slug: "casa-meridiana", title: "Casa Meridiana", category: "residential", location: "Malibu, California", year: 2024, area: "620 m²",
    scope: ["Architecture", "Interior design", "Landscape"],
    summary: "A cantilevered coastal house that dissolves the boundary between living room and horizon.",
    description:
      "Casa Meridiana is organised as three stacked horizontal planes, each drawn out toward the ocean. Deep overhangs temper the western sun while full-height glazing keeps the interior in constant conversation with the water.\n\nThe material palette — board-formed concrete, bleached oak and honed travertine — is deliberately restrained, allowing light and shadow to become the primary decoration.\n\nA long reflecting pool runs the length of the terrace, doubling the architecture at dusk.",
    cover: "/images/villa-dusk.jpg", gallery: ["/images/villa-dusk.jpg", "/images/interior-arches.jpg", "/images/kitchen-stone.jpg", "/images/pavilion-sand.jpg"], featured: true,
  }),
  p({
    id: "p2", slug: "the-linen-house", title: "The Linen House", category: "interior-design", location: "Lisbon, Portugal", year: 2023, area: "240 m²",
    scope: ["Interior architecture", "Custom joinery", "Furniture"],
    summary: "A soft, sun-washed apartment composed in arches, limewash and raw linen.",
    description:
      "Set within a restored nineteenth-century building, The Linen House reinterprets traditional Portuguese vaulting in a contemporary, minimal language.\n\nA sequence of arched openings organises the plan and frames long views through the apartment. Limewashed walls, oak floors and handwoven textiles keep the atmosphere warm and tactile.",
    cover: "/images/interior-arches.jpg", gallery: ["/images/interior-arches.jpg", "/images/interior-warm.jpg", "/images/stair-light.jpg", "/images/louvres-sand.jpg"], featured: true,
  }),
  p({
    id: "p3", slug: "obsidian-tower", title: "Obsidian Tower", category: "commercial", location: "Singapore", year: 2025, area: "34,000 m²",
    scope: ["Architecture", "Façade engineering", "Workplace interiors"],
    summary: "A slender glass tower whose faceted skin shifts in tone from dawn to dusk.",
    description:
      "Obsidian Tower rises from a compact urban site as two interlocking volumes. The façade is formed from deeply recessed, vertically articulated glazing that reduces solar gain and gives the building a crisp, sculptural presence.\n\nInside, naturally lit floorplates are planned for adaptability, with generous communal terraces every six storeys.",
    cover: "/images/tower-steel.jpg", gallery: ["/images/tower-steel.jpg", "/images/tower-dusk.jpg", "/images/stair-noir.jpg", "/images/louvres-noir.jpg"], featured: true,
  }),
  p({
    id: "p4", slug: "pavilion-on-still-water", title: "Pavilion on Still Water", category: "architecture", location: "Lake Como, Italy", year: 2022, area: "180 m²",
    scope: ["Architecture", "Landscape", "Lighting"],
    summary: "A single roof plane hovering over a lake — a study in lightness and reflection.",
    description:
      "A slim timber-and-steel roof floats on eight slender columns above a stone terrace, creating a pavilion that is part boathouse, part retreat.\n\nGlazed screens slide away completely in summer, leaving only the roof, the water and the sky.",
    cover: "/images/pavilion-lake.jpg", gallery: ["/images/pavilion-lake.jpg", "/images/pavilion-sand.jpg", "/images/courtyard-olive.jpg"], featured: true,
  }),
  p({
    id: "p5", slug: "hotel-terracotta", title: "Hotel Terracotta", category: "hospitality", location: "Marrakech, Morocco", year: 2024, area: "4,200 m²",
    scope: ["Architecture", "Interior design", "FF&E"],
    summary: "A 38-key boutique hotel arranged around shaded courtyards and rammed-earth walls.",
    description:
      "Hotel Terracotta draws on the region's earthen building traditions, reinterpreted with a modern, calm sensibility. Rammed-earth walls keep interiors naturally cool, while a sequence of courtyards provides places to gather, dine and retreat.\n\nEach guest suite has a private, planted terrace and a bathroom carved from a single block of local stone.",
    cover: "/images/courtyard-terra.jpg", gallery: ["/images/courtyard-terra.jpg", "/images/villa-terra.jpg", "/images/interior-warm.jpg", "/images/kitchen-oak.jpg"], featured: false,
  }),
  p({
    id: "p6", slug: "penthouse-noir", title: "Penthouse Noir", category: "luxury-spaces", location: "New York, USA", year: 2023, area: "410 m²",
    scope: ["Interior architecture", "Bespoke furniture", "Art curation"],
    summary: "A dark, enveloping penthouse where bronze, stone and shadow frame the skyline.",
    description:
      "Penthouse Noir inverts the typical glass-box aesthetic. Rich, low-lit interiors in blackened oak, bronze and smoked glass create an intimate atmosphere against the city's glittering backdrop.\n\nEvery piece of furniture and lighting was designed specifically for the apartment.",
    cover: "/images/interior-noir.jpg", gallery: ["/images/interior-noir.jpg", "/images/stair-noir.jpg", "/images/villa-noir.jpg"], featured: false,
  }),
  p({
    id: "p7", slug: "sage-atelier", title: "Sage Atelier", category: "commercial", location: "Copenhagen, Denmark", year: 2022, area: "950 m²",
    scope: ["Workplace design", "Interior architecture"],
    summary: "A calm creative studio for a design agency, planned around daylight and craft.",
    description:
      "Sage Atelier transforms a former warehouse into a bright, flexible studio. Soft green plaster, pale ash joinery and north-facing roof lights create a restful, productive environment.\n\nThe plan is built around a generous central table that doubles as the agency's workshop, gallery and dining room.",
    cover: "/images/interior-sage.jpg", gallery: ["/images/interior-sage.jpg", "/images/louvres-sand.jpg", "/images/kitchen-stone.jpg"], featured: false,
  }),
  p({
    id: "p8", slug: "dune-house", title: "Dune House", category: "residential", location: "Tulum, Mexico", year: 2021, area: "380 m²",
    scope: ["Architecture", "Interior design", "Landscape"],
    summary: "A sand-toned family retreat of shaded terraces and cross-ventilated rooms.",
    description:
      "Dune House uses thick masonry walls, deep verandas and carefully positioned openings to remain comfortable without mechanical cooling for most of the year.\n\nA central courtyard brings light and breeze into the heart of the plan.",
    cover: "/images/villa-sand.jpg", gallery: ["/images/villa-sand.jpg", "/images/pavilion-sand.jpg", "/images/kitchen-oak.jpg", "/images/courtyard-olive.jpg"], featured: false,
  }),
  p({
    id: "p9", slug: "louvre-library", title: "Louvre Library", category: "architecture", location: "Kyoto, Japan", year: 2025, area: "2,100 m²",
    scope: ["Architecture", "Façade design"],
    summary: "A reading house wrapped in timber fins that filter daylight into gentle patterns.",
    description:
      "A private library and reading house, wrapped in a screen of vertical timber fins. The fins modulate daylight and views throughout the day, casting slow-moving shadows across the interior.\n\nThe building is naturally ventilated and constructed almost entirely from sustainably sourced timber.",
    cover: "/images/louvres-noir.jpg", gallery: ["/images/louvres-noir.jpg", "/images/louvres-sand.jpg", "/images/stair-light.jpg"], featured: false,
  }),
];
