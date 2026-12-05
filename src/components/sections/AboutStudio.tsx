import { RevealText } from "@/components/animations/RevealText";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { principles } from "@/config/stats";
import { StatsRow } from "./StatsRow";

/** Sticky-storytelling split screen: the image stays pinned (CSS sticky) while the philosophy scrolls. */
export function AboutStudio() {
  return (
    <section aria-labelledby="about-title" className="relative">
      <div className="grid lg:grid-cols-2">
        <div className="relative lg:order-1">
          <div className="lg:sticky lg:top-0 lg:h-svh">
            <ParallaxImage src="/images/projects/dha-residence-02.jpg" alt="Residence facade with stone cladding, timber soffits and a landscaped terrace" sizes="(min-width:1024px) 50vw, 100vw" wrapperClassName="aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:h-full" amount={6} />
          </div>
        </div>

        <div className="container-x flex flex-col justify-center gap-24 py-20 lg:order-2 lg:gap-32 lg:py-[20svh] lg:pl-[clamp(2rem,5vw,6rem)] lg:pr-[clamp(1.25rem,3.2vw,4.5rem)]">
          <div className="flex flex-col gap-8">
            <Eyebrow>The studio</Eyebrow>
            <RevealText as="h2" text={"We design spaces\nthat feel inevitable."} emphasis={["inevitable."]} className="t-h2" />
            <p id="about-title" className="sr-only">About The Fine Arch</p>
            <p className="t-lead max-w-xl text-muted">
              The Fine Arch is an independent practice of architects and interior designers. Our work is quiet, precise and deeply considered — rooted in landscape, light and the people who inhabit each space.
            </p>
            <div><Button href="/about" variant="outline">Our story</Button></div>
          </div>

          <ol className="flex flex-col gap-14">
            {principles.map((p, i) => (
              <li key={p.title} className="border-t border-line pt-8">
                <p className="font-serif text-lg text-accent-ink">0{i + 1}</p>
                <h3 className="t-h3 mt-3">{p.title}</h3>
                <p className="mt-4 max-w-lg text-muted">{p.body}</p>
              </li>
            ))}
          </ol>

          <StatsRow />
        </div>
      </div>
    </section>
  );
}
