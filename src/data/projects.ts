import type { Project } from "@/types";

const p = (x: Omit<Project, "published">): Project => ({ ...x, published: true });
const img = (name: string) => `/images/projects/${name}.jpg`;
const seq = (slug: string, n: number) => Array.from({ length: n }, (_, i) => img(`${slug}-${String(i + 1).padStart(2, "0")}`));

/**
 * Studio project seed content. Add `year` / `area` per project (optional) once confirmed.
 * Manage and extend projects from /admin once storage is configured.
 */
export const seedProjects: Project[] = [
  p({
    id: "p-dha-residence", slug: "apartment-design-and-build-dha-karachi", title: "Apartment Design & Build", category: "residential",
    location: "DHA, Karachi", scope: ["Architectural design", "Construction", "Landscape"],
    summary: "A contemporary family residence in DHA, Karachi — designed and built as a single, coherent project.",
    description:
      "This residence is organised around a bold, cantilevered roof plane and a composition of travertine-toned stone volumes. Warm timber soffits with concealed linear lighting give the entrance and terraces a calm, welcoming character, while a double-height glazed opening draws daylight deep into the home.\n\nVertical timber slats and a planted front garden screen the boundary wall and soften the street edge. Dark, fluted gates and a stone-paved forecourt keep the approach quiet and refined, and soft wall lighting highlights the facade after dark.",
    cover: img("dha-residence-01"), gallery: [img("dha-residence-01"), img("dha-residence-02")], featured: true,
  }),
  p({
    id: "p-soneri-bank", slug: "soneri-bank-branch", title: "Soneri Bank Branch", category: "commercial",
    scope: ["Facade design", "Interior design", "Signage integration"],
    summary: "Exterior and interior design for a Soneri Bank branch, built around the brand's warm yellow.",
    description:
      "The exterior is a calm, textured facade with a vertical fin detail and backlit signage, framed above a full-height glazed banking hall and a bold yellow fascia that anchors the brand at street level.\n\nInside, the banking hall is organised for clarity: timber-and-grey counters with yellow accents, a slatted partition that separates a lounge from the workspace, ring pendants and linear ceiling lighting, and generous daylight from the glazed frontage.",
    cover: img("soneri-bank-exterior"), gallery: [img("soneri-bank-exterior"), ...seq("soneri-bank", 5)], featured: true,
  }),
  p({
    id: "p-ruya-cafe", slug: "ruya-cafe", title: "Rüya Café", category: "commercial",
    scope: ["Interior design", "Furniture & joinery", "Lighting", "Branding details"],
    summary: "A bright, playful café interior of sunshine yellow, warm timber and colourful chairs.",
    description:
      "Rüya Café pairs an industrial shell — exposed black services and a soft stone floor — with a warm, cheerful palette of yellow walls, fluted timber panelling and natural planting.\n\nA welcome counter with a glowing backdrop and menu boards greets guests, while deep banquettes, painted timber chairs and teal pendant lights create varied seating zones. Small details — a customer-feedback wall, framed art and a world-map feature wall — give the space its personality.",
    cover: img("ruya-cafe-09"), gallery: [img("ruya-cafe-09"), ...seq("ruya-cafe", 8)], featured: true,
  }),
  p({
    id: "p-halan-mfb", slug: "halan-microfinance-bank", title: "Halan Microfinance Bank", category: "commercial",
    scope: ["Interior design", "Space planning", "Lighting", "Furniture layout"],
    summary: "A welcoming microfinance bank interior with a sculptural reception and colour-blocked zones.",
    description:
      "The design for Halan Microfinance Bank replaces the typical teller-line with an open, approachable plan. A curved, fluted reception desk anchors the entrance, and timber slat screens define the workspace and waiting areas without closing them off.\n\nWarm orange, teal and green accent walls provide wayfinding and identity, glazed meeting rooms with slim black frames offer privacy for client discussions, and carefully layered lighting keeps the hall calm and professional.",
    cover: img("halan-microfinance-bank-10"), gallery: [img("halan-microfinance-bank-10"), ...seq("halan-microfinance-bank", 9)], featured: false,
  }),
  p({
    id: "p-ubl-branch", slug: "ubl-branch-facade", title: "UBL Branch Designs", category: "commercial",
    scope: ["Facade design", "Signage integration", "Interior design"],
    summary: "A series of UBL branch facades — corner, mid-block and multi-storey — in grey cladding, glass and branded blue.",
    description:
      "A family of branch designs for United Bank, adapted to very different plots: a wide two-storey frontage with parking, a lit corner building, and slim multi-storey buildings in dark composite panels or classical stone detailing.\n\nAcross them, the blue fascia, backlit logo and ATM are integrated into the facade, glazed banking halls open to the street, and lit steps and downlights give each branch a clear presence after dark.",
    cover: img("ubl-branch-01"), gallery: [img("ubl-branch-01"), ...[3, 4, 5, 6, 7, 8, 9].map((n) => img(`ubl-branch-0${n}`)), img("ubl-branch-02")], featured: false,
  }),
  p({
    id: "p-75-degrees-hot", slug: "75-degrees-hot", title: "75 Degrees Hot", category: "commercial",
    scope: ["Facade design", "Signage & neon lighting", "Interior fit-out"],
    summary: "A food-outlet frontage of fluted dark cladding and vivid green neon signage, built and lit for the night.",
    description:
      "The 75 Degrees Hot frontage pairs dark fluted cladding with glowing green signage, so the brand reads clearly from the street after dark.\n\nA full-height glazed entrance with a frosted logo graphic, a take-away window and a stepped, paved approach keep the outlet open and easy to find.",
    cover: img("75-degrees-hot-01"), gallery: [img("75-degrees-hot-01")], featured: false,
  }),
  p({
    id: "p-prayer-hall", slug: "prayer-hall-interior", title: "Prayer Hall Interior", category: "commercial",
    scope: ["Interior design", "Lighting", "Ceiling & joinery design"],
    summary: "A serene prayer hall of cream tiles, timber slats and warm gold-lit lattice panels.",
    description:
      "Carved lattice panels glow with concealed warm lighting against pale tiled walls, while vertical timber slats and a pointed-arch mihrab niche focus the qibla wall.\n\nA geometric ceiling feature, a crystal chandelier and a patterned prayer carpet with individual prayer spaces complete a calm, ordered interior.",
    cover: img("prayer-hall-03"), gallery: [img("prayer-hall-03"), img("prayer-hall-01"), img("prayer-hall-02")], featured: false,
  }),
  p({
    id: "p-meeting-room", slug: "corporate-meeting-room", title: "Corporate Meeting Room", category: "commercial",
    scope: ["Interior design", "Lighting", "Furniture layout"],
    summary: "A bright boardroom with a long timber table, blue ergonomic chairs and a slatted ceiling feature.",
    description:
      "A long timber-veneer table sits beneath a slatted timber ceiling band with recessed downlights, with a built-in niche and display shelf adding warmth to the cream walls.\n\nBlue ergonomic chairs bring colour, and a frosted-glass partition keeps the room private yet bright.",
    cover: img("meeting-room-01"), gallery: [img("meeting-room-01")], featured: false,
  }),
  p({
    id: "p-dusk-villa", slug: "dusk-villa", title: "Dusk Villa", category: "residential",
    scope: ["Architectural design", "Facade design", "Landscape lighting"],
    summary: "A two-storey villa of travertine, timber and black stone, lit to glow against the evening sky.",
    description:
      "A floating upper volume with a deep timber soffit shelters a terrace of travertine and slatted timber panels, while a tall black-stone tower anchors the corner and houses the gate.\n\nOn the ground floor, a warmly lit travertine wall frames a sculptural bonsai in a planted bed, and slim, framed openings and a timber entrance door give the facade a calm, layered rhythm.",
    cover: img("dusk-villa-01"), gallery: [img("dusk-villa-01")], featured: true,
  }),
  p({
    id: "p-three-storey", slug: "three-storey-residence", title: "Three-Storey Residence", category: "residential",
    scope: ["Architectural design", "Facade design"],
    summary: "A compact three-storey home composed of white volumes, deep brown frames and a stone feature wall.",
    description:
      "Deep brown frames wrap the lower living spaces, a timber-lined terrace with a glass balustrade sits above, and a stone-clad feature wall with slim vertical windows balances the composition on the right.\n\nA louvred screen adds privacy to the upper floor, and a timber double door with warm uplighting makes the entrance clear and inviting.",
    cover: img("three-storey-01"), gallery: [img("three-storey-01")], featured: false,
  }),
  p({
    id: "p-townhouse", slug: "contemporary-townhouse", title: "Contemporary Townhouse", category: "residential",
    scope: ["Architectural design", "Facade design"],
    summary: "A slender two-storey townhouse with a white cantilevered box, grey textured cladding and warm timber soffits.",
    description:
      "A white cantilevered volume projects over the entrance, contrasting with horizontally textured grey cladding. Timber-lined soffits and spot lighting warm the balconies, and planters along the roofline soften the silhouette.\n\nDark timber double doors, slim vertical light fittings and a stepped, paved entrance complete the street frontage.",
    cover: img("townhouse-01"), gallery: [img("townhouse-01")], featured: false,
  }),
  p({
    id: "p-single-storey", slug: "single-storey-residence", title: "Single-Storey Residence", category: "residential",
    scope: ["Architectural design", "Facade design"],
    summary: "A compact single-storey home in white and charcoal with a textured stone feature wall.",
    description:
      "A flat roof with a timber-lined soffit shades a covered entrance, framed by a white wall on one side and a textured charcoal stone wall with vertical light fins on the other.\n\nWall lights, a timber entrance door and low planting around the steps give the small house a welcoming, well-resolved presence.",
    cover: img("single-storey-01"), gallery: [img("single-storey-01")], featured: false,
  }),
  p({
    id: "p-living-room", slug: "living-room-interior", title: "Living Room Interior", category: "residential",
    scope: ["Interior design", "Lighting", "Soft furnishings"],
    summary: "A soft, tonal living room of cream drapery, panelled walls and tufted seating.",
    description:
      "A restrained cream-and-sand palette creates a calm, enveloping living room. Floor-to-ceiling drapes filter daylight, framed wall panels and a low wainscot add classical detail, and a concealed cove light washes the ceiling with a gentle glow.\n\nTufted sofas and a layered timber coffee table complete the seating area, with a large-leaf plant adding a fresh note of green.",
    cover: img("living-room-interior-01"), gallery: [img("living-room-interior-01")], featured: false,
  }),
];
