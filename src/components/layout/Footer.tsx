import { MessageCircle } from "lucide-react";
import { InstagramIcon as Instagram, LinkedinIcon as Linkedin } from "@/components/ui/SocialIcons";
import { TLink } from "@/components/animations/PageTransition";
import { navLinks, siteConfig, whatsappLink } from "@/config/site";
import { Year } from "./Year";

export function Footer() {
  const c = siteConfig.contact;
  return (
    <footer className="bg-dark text-[#f5f2eb]">
      <div className="container-x pb-8 pt-20 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-h3 max-w-md">Architecture and interiors, composed with <span className="italic-serif">light, material and time.</span></p>
            <a href={`mailto:${c.email}`} className="link-underline mt-8 inline-block text-lg">{c.email}</a>
          </div>
          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
            <h2 className="t-eyebrow mb-5 opacity-60">Navigate</h2>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}><TLink href={l.href} className="link-underline inline-block py-1">{l.label}</TLink></li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <h2 className="t-eyebrow mb-5 opacity-60">Studio</h2>
            <address className="space-y-2 not-italic opacity-90">
              <p>{c.address}</p>
              <p><a href={`tel:${c.phone.replace(/[^+\d]/g, "")}`} className="link-underline">{c.phone}</a></p>
              <p className="opacity-60">{c.hours}</p>
            </address>
            <ul className="mt-6 flex gap-3">
              {[
                { href: siteConfig.social.instagram, label: "Instagram", Icon: Instagram },
                { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: Linkedin },
                { href: whatsappLink(), label: "WhatsApp", Icon: MessageCircle },
              ].map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-full border border-current/30 transition-colors hover:bg-accent hover:text-[#141414]">
                    <Icon className="size-[18px]" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p aria-hidden className="mt-20 select-none font-serif text-[clamp(4.5rem,21vw,22rem)] leading-[0.8] tracking-[-0.05em] opacity-[0.07]">Archora</p>

        <div className="mt-10 flex flex-col gap-3 border-t border-current/15 pt-6 text-xs opacity-60 sm:flex-row sm:justify-between">
          <p>© <Year /> Archora Studio. All rights reserved.</p>
          <p>Demonstration website — imagery and project content are placeholders.</p>
        </div>
      </div>
    </footer>
  );
}
