import type { Post } from "@/types";

/** Seed journal articles. When you edit one here, set its `updatedAt` to that day (/admin does this automatically). */
export const seedPosts: Post[] = [
  {
    id: "j1", slug: "the-quiet-power-of-restraint", title: "The Quiet Power of Restraint", category: "Philosophy",
    excerpt: "Why the most memorable spaces are often the ones that do the least — and how to design with confidence by removing rather than adding.",
    author: "The Fine Arch", date: "2026-03-12", updatedAt: "2026-03-12", readTime: 5, cover: "/images/projects/halan-microfinance-bank-01.jpg", published: true,
    content: "Restraint is not the absence of design; it is design at its most concentrated. When a room contains only what it needs, each element is asked to carry more meaning.\n\n## Begin with light\n\nWe start every project by studying how daylight moves across a site. Openings, depths and surfaces are then composed to capture that movement — and everything else is allowed to be quiet.\n\n## Choose fewer materials\n\nA limited palette creates calm and coherence. We typically work with three or four primary materials per project, selected for the way they age.\n\n## Edit relentlessly\n\nThe final stage of every design is subtraction. If an element does not improve the space, it goes.",
  },
  {
    id: "j2", slug: "designing-with-daylight", title: "Designing with Daylight", category: "Architecture",
    excerpt: "A practical look at orientation, overhangs and aperture design — and why great buildings are shaped by the sun.",
    author: "The Fine Arch", date: "2026-02-02", updatedAt: "2026-02-02", readTime: 6, cover: "/images/projects/dha-residence-02.jpg", published: true,
    content: "Daylight is the most valuable and least expensive material available to an architect. Used well, it transforms ordinary rooms into extraordinary ones.\n\n## Orientation first\n\nA building's section and plan should be tuned to its latitude. South-facing glazing needs shading; north light is soft and consistent.\n\n## Depth matters\n\nDeep reveals and overhangs soften contrast and reduce glare, while also making walls feel substantial.\n\n## Think in layers\n\nSheer curtains, timber screens and operable shutters allow occupants to adjust light throughout the day.",
  },
  {
    id: "j3", slug: "choosing-materials-that-age-well", title: "Choosing Materials That Age Well", category: "Materials",
    excerpt: "Patina, wear and weathering — how to select materials that gain character over time rather than lose it.",
    author: "The Fine Arch", date: "2025-11-20", updatedAt: "2025-11-20", readTime: 4, cover: "/images/projects/ruya-cafe-05.jpg", published: true,
    content: "The best materials improve with use. Stone softens, timber warms, and metals develop depth.\n\n## Embrace patina\n\nHonest materials — lime plaster, oiled oak, unlacquered brass — record the life of a home. We encourage clients to see this as a feature, not a flaw.\n\n## Detail for durability\n\nGood detailing protects materials where it matters: drip edges, protected end-grain and replaceable wear surfaces.\n\n## Source locally where possible\n\nLocal materials reduce embodied carbon and root a building in its place.",
  },
  {
    id: "j4", slug: "planning-a-renovation-first-steps", title: "Planning a Renovation: First Steps", category: "Guides",
    excerpt: "A short guide to briefs, budgets and building surveys — the groundwork that makes every renovation run smoothly.",
    author: "The Fine Arch", date: "2025-09-08", updatedAt: "2025-09-08", readTime: 7, cover: "/images/projects/soneri-bank-03.jpg", published: true,
    content: "A successful renovation starts long before the first wall comes down.\n\n## Write a clear brief\n\nList what you love, what frustrates you, and how you want to live. Priorities will guide every decision that follows.\n\n## Survey the existing building\n\nA measured survey and condition report prevent surprises. Understanding structure, services and heritage constraints early saves time and money.\n\n## Set a realistic budget\n\nInclude fees, contingency and furnishings. A 10–15% contingency is prudent on any existing building.",
  },
];
