import { Mail, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon as Instagram, LinkedinIcon as Linkedin } from "@/components/ui/SocialIcons";
import { RevealText } from "@/components/animations/RevealText";
import { Magnetic } from "@/components/animations/Magnetic";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { siteConfig, whatsappLink } from "@/config/site";

export function ContactCTA() {
  const c = siteConfig.contact;
  return (
    <section aria-labelledby="cta-title" className="section-y bg-dark text-[#f5f2eb]">
      <div className="container-x">
        <Eyebrow className="mb-10 !text-accent">Start a conversation</Eyebrow>
        <h2 id="cta-title" className="t-display max-w-[14ch]">
          <RevealText text={"Let's Create\nSomething\nExtraordinary."} emphasis={["Extraordinary."]} stagger={0.08} />
        </h2>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12">
          <div className="flex flex-wrap items-center gap-4 lg:col-span-6">
            <Magnetic><Button href="/contact#consultation" variant="light">Book a consultation</Button></Magnetic>
            <Button href={whatsappLink()} variant="light">Chat on WhatsApp</Button>
          </div>
          <ul className="space-y-3 lg:col-span-4 lg:col-start-8">
            <li><a href={`mailto:${c.email}`} className="link-underline inline-flex items-center gap-3 py-1"><Mail className="size-4 text-accent" aria-hidden />{c.email}</a></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${c.phone}`} className="link-underline inline-flex items-center gap-3 py-1"><Phone className="size-4 text-accent" aria-hidden />{c.phone}</a></li>
            <li className="flex gap-3 pt-3">
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-full border border-current/30 transition-colors hover:bg-accent hover:text-[#141414]"><Instagram className="size-[18px]" aria-hidden /></a>
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full border border-current/30 transition-colors hover:bg-accent hover:text-[#141414]"><Linkedin className="size-[18px]" aria-hidden /></a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid size-11 place-items-center rounded-full border border-current/30 transition-colors hover:bg-accent hover:text-[#141414]"><MessageCircle className="size-[18px]" aria-hidden /></a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
