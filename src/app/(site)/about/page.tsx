import type { Metadata } from "next";
import Image from "next/image";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { RevealImage } from "@/components/animations/RevealImage";
import { RevealText } from "@/components/animations/RevealText";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { StatsRow } from "@/components/sections/StatsRow";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { principles } from "@/config/stats";

export const metadata: Metadata = {
  title: "About",
  description: "Archora Studio is an independent architecture and interior design practice guided by light, material and the way people live.",
  alternates: { canonical: "/about" },
};

const team = [
  { name: "Principal Architect", role: "Founder · Architecture" },
  { name: "Design Director", role: "Interiors & Furniture" },
  { name: "Associate Architect", role: "Technical Delivery" },
  { name: "Visualization Lead", role: "3D & Animation" },
];

export default function AboutPage() {
  return (
    <>
      <header className="container-x pb-20 pt-36 sm:pt-44 lg:pt-52">
        <Eyebrow className="mb-8">About the studio</Eyebrow>
        <h1 className="t-display"><RevealText inView={false} stagger={0.08} delay={0.1} text={"Quiet buildings.\nLasting impressions."} emphasis={["impressions."]} /></h1>
      </header>

      <section aria-label="Studio imagery" className="container-x">
        <ParallaxImage src="/images/pavilion-lake.jpg" alt="Slender pavilion roof reflected in still water" priority sizes="100vw" wrapperClassName="aspect-[16/10] sm:aspect-[21/9]" amount={8} />
      </section>

      <section className="section-y container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4"><Eyebrow>Our story</Eyebrow></div>
        <div className="space-y-8 lg:col-span-7 lg:col-start-6">
          <RevealText as="p" className="t-h3" text="Founded on the belief that architecture should feel calm, generous and inevitable — a place you instantly understand and never tire of." />
          <p className="text-muted">Archora Studio is an independent practice of architects, interior designers and visualisers. We work on private houses, hospitality, workplaces and cultural spaces — collaborating closely with clients, craftspeople and engineers to deliver buildings that are precise in detail and generous in spirit.</p>
          <p className="text-muted">Every commission starts with listening and ends with care: we stay involved through construction and handover to protect the idea we began with. (Demonstration copy — replace with the studio&apos;s real story.)</p>
        </div>
      </section>

      <section className="bg-surface/60">
        <div className="grid lg:grid-cols-2">
          <RevealImage curtain="bg-surface" className="aspect-[4/5] lg:aspect-auto lg:min-h-[80svh]">
            <div className="relative size-full"><Image src="/images/interior-warm.jpg" alt="Warm interior with arched openings and soft daylight" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" /></div>
          </RevealImage>
          <div className="container-x flex flex-col justify-center gap-14 py-20 lg:px-[clamp(2rem,5vw,6rem)]">
            <Eyebrow>Philosophy</Eyebrow>
            <ol className="space-y-12">
              {principles.map((p, i) => (
                <li key={p.title}>
                  <p className="font-serif text-lg text-accent-ink">0{i + 1}</p>
                  <h2 className="t-h3 mt-2">{p.title}</h2>
                  <p className="mt-3 max-w-md text-muted">{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section-y container-x"><StatsRow /></section>

      <section aria-labelledby="team-title" className="container-x pb-28">
        <h2 id="team-title" className="t-h2 mb-4">The <span className="italic-serif">team</span></h2>
        <p className="mb-14 text-xs italic text-muted">Placeholder roles — add real team members and portraits.</p>
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {team.map((t, i) => (
            <li key={t.name} className="group bg-bg p-8 transition-colors duration-500 hover:bg-surface">
              <span className="grid size-16 place-items-center rounded-full border border-line font-serif text-2xl text-accent-ink transition-colors group-hover:bg-accent group-hover:text-[#141414]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-10 font-serif text-2xl">{t.name}</h3>
              <p className="mt-1 text-sm text-muted">{t.role}</p>
            </li>
          ))}
        </ul>
      </section>
      <ContactCTA />
    </>
  );
}
