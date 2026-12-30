import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { pageMetadata } from "@/config/seo";
import Image from "next/image";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { RevealImage } from "@/components/animations/RevealImage";
import { RevealText } from "@/components/animations/RevealText";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { principal, siteConfig, whatsappLink } from "@/config/site";
import { principles } from "@/config/stats";

export const metadata: Metadata = pageMetadata({
  title: "About Our Architecture & Design Studio",
  description: "Meet Muhammad Manan, licensed Principal Architect & CEO of The Fine Arch — an architecture and interior design studio with offices in Karachi.",
  path: "/about",
});


export default function AboutPage() {
  const c = siteConfig.contact;
  const facts: [string, React.ReactNode][] = [
    [principal.title, `${principal.name} — licensed with PCATP, associated with IAP`],
    ["Project types", "Residences, bank branches, cafés, offices, prayer halls"],
    ["Areas served", siteConfig.areasServed.join(", ")],
    ...c.offices.map((o): [string, React.ReactNode] => [o.name, o.address]),
    ["Phone / WhatsApp", <a key="phone" href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-underline">{c.phone}</a>],
    ["Email", <a key="email" href={`mailto:${c.email}`} className="link-underline">{c.email}</a>],
    ["Hours", c.hours],
  ];
  return (
    <>
      <PageSchema type="AboutPage" name="About The Fine Arch" description="About The Fine Arch architecture and interior design studio in Karachi." path="/about" breadcrumb={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      <header className="container-x pb-20 pt-36 sm:pt-44 lg:pt-52">
        <Eyebrow className="mb-8">About the studio</Eyebrow>
        <h1 className="t-display"><RevealText inView={false} stagger={0.08} delay={0.1} text={"Quiet buildings.\nLasting impressions."} emphasis={["impressions."]} /></h1>
      </header>

      <section aria-label="Studio imagery" className="container-x">
        <ParallaxImage src="/images/projects/dha-residence-01.jpg" alt="Residence in DHA, Karachi at dusk" priority sizes="100vw" wrapperClassName="aspect-[16/10] sm:aspect-[21/9]" amount={8} />
      </section>

      <section className="section-y container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4"><Eyebrow>Our story</Eyebrow></div>
        <div className="space-y-8 lg:col-span-7 lg:col-start-6">
          <RevealText as="p" className="t-h3" text="Founded on the belief that architecture should feel calm, generous and inevitable — a place you instantly understand and never tire of." />
          <p className="text-muted">The Fine Arch is an independent practice of architects, interior designers and visualisers. We work on private houses, hospitality, workplaces and cultural spaces — collaborating closely with clients, craftspeople and engineers to deliver buildings that are precise in detail and generous in spirit.</p>
          <p className="text-muted">Every commission starts with listening and ends with care: we stay involved through construction and handover to protect the idea we began with.</p>
        </div>
      </section>

      <section className="bg-surface/60">
        <div className="grid lg:grid-cols-2">
          <RevealImage curtain="bg-surface" className="aspect-[4/5] lg:aspect-auto lg:min-h-[80svh]">
            <div className="relative size-full"><Image src="/images/projects/ruya-cafe-02.jpg" alt="Café interior with yellow fluted wall and timber counter" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" /></div>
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

      <section aria-labelledby="facts-title" className="section-y container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4"><h2 id="facts-title" className="t-h2">At a <span className="italic-serif">glance</span></h2></div>
        <dl className="grid gap-x-8 gap-y-8 border-t border-line pt-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {facts.map(([k, v]) => (
            <div key={k}><dt className="t-eyebrow text-muted">{k}</dt><dd className="mt-2">{v}</dd></div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="team-title" className="container-x pb-28">
        <h2 id="team-title" className="t-h2 mb-14">Meet the <span className="italic-serif">principal</span></h2>
        <div className="grid gap-px border border-line bg-line">
          <div className="grid gap-10 bg-bg p-8 sm:p-12 lg:grid-cols-12">
            <span aria-hidden className="grid size-20 place-items-center rounded-full border border-line font-serif text-3xl text-accent-ink lg:col-span-2">MM</span>
            <div className="lg:col-span-10">
              <h3 className="font-serif text-3xl sm:text-4xl">{principal.name}</h3>
              <p className="mt-2 text-lg text-muted">{principal.title}</p>
              <ul className="mt-8 space-y-3 border-t border-line pt-8">
                {principal.credentials.map((c) => <li key={c} className="flex gap-3"><span aria-hidden className="mt-3 h-px w-6 shrink-0 bg-accent-ink" />{c}</li>)}
                {principal.associations.map((a) => <li key={a} className="flex gap-3"><span aria-hidden className="mt-3 h-px w-6 shrink-0 bg-accent-ink" />Associated with the {a}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
