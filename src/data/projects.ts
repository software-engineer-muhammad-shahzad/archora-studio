import type { Project } from "@/types";

const p = (x: Omit<Project, "published">): Project => ({ ...x, published: true });
const img = (name: string) => `/images/projects/${name}.jpg`;
const seq = (slug: string, n: number) => Array.from({ length: n }, (_, i) => img(`${slug}-${String(i + 1).padStart(2, "0")}`));

/**
 * Studio project seed content. Add `year` / `area` per project (optional) once confirmed.
 * Manage and extend projects from /admin once storage is configured.
 * When you edit a project here, set its `updatedAt` to that day (/admin does this automatically).
 */
export const seedProjects: Project[] = [
  p({
    id: "p-dha-residence", slug: "apartment-design-and-build-dha-karachi", title: "Modern Villa Design", category: "residential",
    updatedAt: "2026-12-30",
    location: "DHA, Karachi", scope: ["Architectural design", "Construction", "Landscape"],
    summary: "A contemporary family residence in DHA, Karachi — designed and built as a single, coherent project.",
    description:
      "This family residence in DHA, Karachi brought architectural design, construction and landscape together in a single project. The house, its boundary and its planting were approached as parts of one composition rather than as separate packages.\n\nThis residence is organised around a bold, cantilevered roof plane and a composition of travertine-toned stone volumes. Warm timber soffits with concealed linear lighting give the entrance and terraces a calm, welcoming character, while a double-height glazed opening draws daylight deep into the home.\n\nVertical timber slats and a planted front garden screen the boundary wall and soften the street edge. Dark, fluted gates and a stone-paved forecourt keep the approach quiet and refined, and soft wall lighting highlights the facade after dark.\n\nHandling design and construction together means the drawings, materials and site work answer to one idea. The stone, timber and lighting seen from the street were considered alongside the planting and paving, so the house and its landscape read as one composition by day and after dark.",
    cover: img("dha-residence-01"), gallery: [img("dha-residence-01"), img("dha-residence-02")], featured: true,
  }),
  p({
    id: "p-soneri-bank", slug: "soneri-bank-branch", title: "Soneri Bank Branch", category: "commercial",
    updatedAt: "2026-12-30",
    scope: ["Facade design", "Interior design", "Signage integration"],
    summary: "Exterior and interior design for a Soneri Bank branch, built around the brand's warm yellow.",
    description:
      "This project for a Soneri Bank branch spans facade design, interior design and signage integration. The brief covers both the face the branch presents to the street and the banking hall that customers and staff use every day.\n\nThe exterior is a calm, textured facade with a vertical fin detail and backlit signage, framed above a full-height glazed banking hall and a bold yellow fascia that anchors the brand at street level.\n\nInside, the banking hall is organised for clarity: timber-and-grey counters with yellow accents, a slatted partition that separates a lounge from the workspace, ring pendants and linear ceiling lighting, and generous daylight from the glazed frontage.\n\nA bank branch has to be recognisable from the road and easy to use once inside. Here the brand colour links the two: it appears on the street frontage and returns at the counters, so customers move from pavement to banking hall within one consistent identity. Planning the facade, signage and interior together also keeps lighting, materials and sightlines working as a single scheme.",
    cover: img("soneri-bank-exterior"), gallery: [img("soneri-bank-exterior"), ...seq("soneri-bank", 5)], featured: true,
  }),
  p({
    id: "p-ruya-cafe", slug: "ruya-cafe", title: "Rüya Café", category: "commercial",
    updatedAt: "2026-12-30",
    scope: ["Interior design", "Furniture & joinery", "Lighting", "Branding details"],
    summary: "A bright, playful café interior of sunshine yellow, warm timber and colourful chairs.",
    description:
      "Rüya Café is a hospitality interior where the scope included interior design, furniture and joinery, lighting and branding details. The aim was a space that feels bright, informal and recognisably its own from the moment guests walk in.\n\nRüya Café pairs an industrial shell — exposed black services and a soft stone floor — with a warm, cheerful palette of yellow walls, fluted timber panelling and natural planting.\n\nA welcome counter with a glowing backdrop and menu boards greets guests, while deep banquettes, painted timber chairs and teal pendant lights create varied seating zones. Small details — a customer-feedback wall, framed art and a world-map feature wall — give the space its personality.\n\nDesigning these elements together lets the café feel like one place rather than a collection of separate choices. The joinery, pendants and graphics share the same cheerful palette, while the mix of banquettes and loose chairs gives guests a choice between a quick coffee, a longer conversation and a group table. The darker ceiling services recede overhead, keeping attention on the warmer surfaces at eye level.",
    cover: img("ruya-cafe-09"), gallery: [img("ruya-cafe-09"), ...seq("ruya-cafe", 8)], featured: true,
  }),
  p({
    id: "p-halan-mfb", slug: "halan-microfinance-bank", title: "Halan Microfinance Bank", category: "commercial",
    updatedAt: "2026-12-30",
    scope: ["Interior design", "Space planning", "Lighting", "Furniture layout"],
    summary: "A welcoming microfinance bank interior with a sculptural reception and colour-blocked zones.",
    description:
      "This interior for Halan Microfinance Bank covers interior design, space planning, lighting and furniture layout. The focus is a banking environment where customers feel welcome to sit down, ask questions and talk through what they need.\n\nThe design for Halan Microfinance Bank replaces the typical teller-line with an open, approachable plan. A curved, fluted reception desk anchors the entrance, and timber slat screens define the workspace and waiting areas without closing them off.\n\nWarm orange, teal and green accent walls provide wayfinding and identity, glazed meeting rooms with slim black frames offer privacy for client discussions, and carefully layered lighting keeps the hall calm and professional.\n\nMicrofinance customers often need time and a conversation rather than a quick transaction, so the layout is planned to feel approachable. Waiting, working and meeting areas are distinct yet visually connected, helping visitors understand where to go as soon as they enter and giving staff a clear view of the floor. Furniture and lighting were planned with the partitions so each zone stays comfortable and usable through the working day.",
    cover: img("halan-microfinance-bank-10"), gallery: [img("halan-microfinance-bank-10"), ...seq("halan-microfinance-bank", 9)], featured: false,
  }),
  p({
    id: "p-ubl-branch", slug: "ubl-branch-facade", title: "UBL Branch Designs", category: "commercial",
    updatedAt: "2026-12-30",
    scope: ["Facade design", "Signage integration", "Interior design"],
    summary: "A series of UBL branch facades — corner, mid-block and multi-storey — in grey cladding, glass and branded blue.",
    description:
      "This series of UBL branch designs covers facade design, signage integration and interior design. It brings several different sites together under one visual language, so each branch reads as part of the same network.\n\nA family of bank branch designs, adapted to very different plots: a wide two-storey frontage with parking, a lit corner building, and slim multi-storey buildings in dark composite panels or classical stone detailing.\n\nAcross them, the blue fascia, backlit logo and ATM are integrated into the facade, glazed banking halls open to the street, and lit steps and downlights give each branch a clear presence after dark.\n\nThe challenge in a branch network is consistency without repetition. Each building keeps the same recognisable elements while responding to its own width, height and position on the street. Considering signage, ATM access, glazing and lighting at the design stage avoids additions that would otherwise clutter the frontage later, and gives customers a familiar, easy-to-find entrance at every location.",
    cover: img("ubl-branch-01"), gallery: [img("ubl-branch-01"), ...[3, 4, 5, 6, 7, 8, 9].map((n) => img(`ubl-branch-0${n}`)), img("ubl-branch-02")], featured: false,
  }),
  p({
    id: "p-75-degrees-hot", slug: "75-degrees-hot", title: "75 Degrees Hot", category: "commercial",
    updatedAt: "2026-12-30",
    scope: ["Facade design", "Signage & neon lighting", "Interior fit-out"],
    summary: "A food-outlet frontage of fluted dark cladding and vivid green neon signage, built and lit for the night.",
    description:
      "The 75 Degrees Hot project is a food and beverage outlet where the scope included facade design, signage and neon lighting, and interior fit-out. The priority was a frontage that draws the eye and makes ordering straightforward.\n\nThe 75 Degrees Hot frontage pairs dark fluted cladding with glowing green signage, so the brand reads clearly from the street after dark.\n\nA full-height glazed entrance with a frosted logo graphic, a take-away window and a stepped, paved approach keep the outlet open and easy to find.\n\nFor a food outlet, the frontage does much of the work of attracting customers, particularly in the evening. The design keeps the background dark and restrained so the illuminated signage and logo stand out clearly. Separating the take-away window from the main entrance gives quick orders and dine-in visitors their own point of arrival, while the glazing lets passers-by see that the outlet is open. Treating signage, lighting and fit-out as one package keeps the identity consistent from street to counter.",
    cover: img("75-degrees-hot-01"), gallery: [img("75-degrees-hot-01")], featured: false,
  }),
  p({
    id: "p-prayer-hall", slug: "prayer-hall-interior", title: "Prayer Hall Interior", category: "commercial",
    updatedAt: "2026-12-30",
    scope: ["Interior design", "Lighting", "Ceiling & joinery design"],
    summary: "A serene prayer hall of cream tiles, timber slats and warm gold-lit lattice panels.",
    description:
      "This prayer hall project included interior design, lighting, and ceiling and joinery design. The intention was a serene, orderly room that supports concentration and gives every worshipper a clear sense of direction.\n\nCarved lattice panels glow with concealed warm lighting against pale tiled walls, while vertical timber slats and a pointed-arch mihrab niche focus the qibla wall.\n\nA geometric ceiling feature, a crystal chandelier and a patterned prayer carpet with individual prayer spaces complete a calm, ordered interior.\n\nA prayer space asks for quiet, clear orientation and comfort for people gathering at set times through the day. The design concentrates detail on the walls, ceiling and mihrab while keeping the floor open and ordered. Warm indirect light reduces glare, and the repeated lattice and slat patterns give the room rhythm without distracting from worship. The restrained cream and timber palette ties the different elements together into one calm whole. Lighting, ceiling and joinery were designed together so they support one another.",
    cover: img("prayer-hall-03"), gallery: [img("prayer-hall-03"), img("prayer-hall-01"), img("prayer-hall-02")], featured: false,
  }),
  p({
    id: "p-meeting-room", slug: "corporate-meeting-room", title: "Corporate Meeting Room", category: "commercial",
    updatedAt: "2026-12-30",
    scope: ["Interior design", "Lighting", "Furniture layout"],
    summary: "A bright boardroom with a long timber table, blue ergonomic chairs and a slatted ceiling feature.",
    description:
      "This corporate meeting room project included interior design, lighting and furniture layout. The intention was a bright, composed room for discussion and presentation, with enough warmth and colour to feel comfortable through longer sessions.\n\nA long timber-veneer table sits beneath a slatted timber ceiling band with recessed downlights, with a built-in niche and display shelf adding warmth to the cream walls.\n\nBlue ergonomic chairs bring colour, and a frosted-glass partition keeps the room private yet bright.\n\nA boardroom has to support long discussions, presentations and visiting guests without feeling formal or tiring. The layout centres on a single shared table with clear circulation around it, so every seat has a comfortable view of the others. The ceiling feature marks the table as the focus of the room and organises the lighting above it. Timber, cream and blue keep the palette warm and professional, while the glazed partition allows the space to borrow light from its surroundings. Display shelving gives the room a place for objects that reflect the organisation.",
    cover: img("meeting-room-01"), gallery: [img("meeting-room-01")], featured: false,
  }),
  p({
    id: "p-dusk-villa", slug: "dusk-villa", title: "Dusk Villa", category: "residential",
    updatedAt: "2026-12-30",
    scope: ["Architectural design", "Facade design", "Landscape lighting"],
    summary: "A two-storey villa of travertine, timber and black stone, lit to glow against the evening sky.",
    description:
      "Dusk Villa is a two-storey residential project where the scope included architectural design, facade design and landscape lighting. The design is built around the contrast between solid stone, warm timber and light.\n\nA floating upper volume with a deep timber soffit shelters a terrace of travertine and slatted timber panels, while a tall black-stone tower anchors the corner and houses the gate.\n\nOn the ground floor, a warmly lit travertine wall frames a sculptural bonsai in a planted bed, and slim, framed openings and a timber entrance door give the facade a calm, layered rhythm.\n\nThe facade is composed to be experienced in the evening as much as in daylight. Light is placed within soffits, against textured stone and into the planting, so depth and material remain legible after sunset. The contrast between the pale travertine, warm timber and dark stone separates the volumes clearly, giving the two-storey house a strong street presence while the terrace and framed openings keep it open and residential in scale.",
    cover: img("dusk-villa-01"), gallery: [img("dusk-villa-01")], featured: true,
  }),
  p({
    id: "p-three-storey", slug: "three-storey-residence", title: "Three-Storey Residence", category: "residential",
    updatedAt: "2026-12-30",
    scope: ["Architectural design", "Facade design"],
    summary: "A compact three-storey home composed of white volumes, deep brown frames and a stone feature wall.",
    description:
      "This three-storey residence project covers architectural design and facade design. The starting point was to give a compact home a composed street elevation with clear depth, privacy and a legible entrance.\n\nDeep brown frames wrap the lower living spaces, a timber-lined terrace with a glass balustrade sits above, and a stone-clad feature wall with slim vertical windows balances the composition on the right.\n\nA louvred screen adds privacy to the upper floor, and a timber double door with warm uplighting makes the entrance clear and inviting.\n\nOn a compact frontage, a three-storey house can easily feel tall and flat. Here the elevation is divided into framed volumes, a terrace and a solid feature wall, which breaks down the height and gives each floor its own character. The balance of glazing, screening and solid surfaces is intended to bring in daylight while protecting the privacy of the rooms that face the street. A limited palette of white, deep brown, timber and stone holds the composition together.",
    cover: img("three-storey-01"), gallery: [img("three-storey-01")], featured: false,
  }),
  p({
    id: "p-townhouse", slug: "contemporary-townhouse", title: "Contemporary Townhouse", category: "residential",
    updatedAt: "2026-12-30",
    scope: ["Architectural design", "Facade design"],
    summary: "A slender two-storey townhouse with a white cantilevered box, grey textured cladding and warm timber soffits.",
    description:
      "This townhouse project covers architectural design and facade design. The starting point was to give a slender two-storey home a distinct identity on the street through a few strong volumes and a restrained set of materials.\n\nA white cantilevered volume projects over the entrance, contrasting with horizontally textured grey cladding. Timber-lined soffits and spot lighting warm the balconies, and planters along the roofline soften the silhouette.\n\nDark timber double doors, slim vertical light fittings and a stepped, paved entrance complete the street frontage.\n\nA narrow plot leaves little room for gestures, so the design relies on depth, texture and light. The projecting volume shelters the entrance and gives the elevation a clear focal point, while the textured cladding adds shadow that changes through the day. Balconies and planting soften the boundary between inside and street. Warm timber and lighting balance the cooler white and grey surfaces, so the house remains welcoming after dark without competing with its neighbours. The entrance, balconies and roofline are treated as parts of one elevation.",
    cover: img("townhouse-01"), gallery: [img("townhouse-01")], featured: false,
  }),
  p({
    id: "p-single-storey", slug: "single-storey-residence", title: "Single-Storey Residence", category: "residential",
    updatedAt: "2026-12-30",
    scope: ["Architectural design", "Facade design"],
    summary: "A compact single-storey home in white and charcoal with a textured stone feature wall.",
    description:
      "This single-storey residence project covers architectural design and facade design. The starting point was to give a compact home presence and character without adding unnecessary height, ornament or complexity.\n\nA flat roof with a timber-lined soffit shades a covered entrance, framed by a white wall on one side and a textured charcoal stone wall with vertical light fins on the other.\n\nWall lights, a timber entrance door and low planting around the steps give the small house a welcoming, well-resolved presence.\n\nA small house benefits from a few elements done carefully. The composition relies on one strong roof line, two contrasting walls and a clearly marked entrance rather than applied decoration. The timber soffit adds warmth overhead and offers shade at the threshold, an important consideration in Karachi's climate. The textured stone catches light from the vertical fins, giving depth to a modest elevation, while the steps and low planting make the transition from street to front door feel considered.",
    cover: img("single-storey-01"), gallery: [img("single-storey-01")], featured: false,
  }),
  p({
    id: "p-living-room", slug: "living-room-interior", title: "Living Room Interior", category: "residential",
    updatedAt: "2026-12-30",
    scope: ["Interior design", "Lighting", "Soft furnishings"],
    summary: "A soft, tonal living room of cream drapery, panelled walls and tufted seating.",
    description:
      "This living room project included interior design, lighting and soft furnishings. The intention was a relaxed, elegant family and guest space, with a consistent tonal palette and layered light that works from morning to evening.\n\nA restrained cream-and-sand palette creates a calm, enveloping living room. Floor-to-ceiling drapes filter daylight, framed wall panels and a low wainscot add classical detail, and a concealed cove light washes the ceiling with a gentle glow.\n\nTufted sofas and a layered timber coffee table complete the seating area, with a large-leaf plant adding a fresh note of green.\n\nThe living room is where a household relaxes and receives guests, so comfort and calm lead the design. Keeping walls, curtains and upholstery close in tone lets texture and light do the work, and helps the room read as larger and more settled. Classical panel details give structure to the walls without heavy ornament. The cove light provides a soft evening layer, while the seating is arranged around a shared table to encourage conversation.",
    cover: img("living-room-interior-01"), gallery: [img("living-room-interior-01")], featured: false,
  }),
];
