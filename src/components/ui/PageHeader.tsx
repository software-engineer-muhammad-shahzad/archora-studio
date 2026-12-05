import { RevealText } from "@/components/animations/RevealText";
import { Eyebrow } from "./SectionHeading";

/** Editorial page intro used on inner pages (sits on the page background, below the fixed header). */
export function PageHeader({ eyebrow, title, intro, emphasis }: { eyebrow: string; title: string; intro?: string; emphasis?: string[] }) {
  return (
    <header className="container-x pb-14 pt-36 sm:pb-20 sm:pt-44 lg:pt-52">
      <Eyebrow className="mb-8">{eyebrow}</Eyebrow>
      <h1 className="t-h1 max-w-[18ch]"><RevealText inView={false} text={title} emphasis={emphasis} stagger={0.08} delay={0.1} /></h1>
      {intro && <p className="t-lead mt-10 max-w-2xl text-muted">{intro}</p>}
    </header>
  );
}
