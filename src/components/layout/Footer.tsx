import { MapPin, MessageCircle } from "lucide-react";
import { FacebookIcon as Facebook, InstagramIcon as Instagram, LinkedinIcon as Linkedin } from "@/components/ui/SocialIcons";
import { TLink } from "@/components/animations/PageTransition";
import { navLinks, siteConfig, whatsappLink } from "@/config/site";
import { BrandMark } from "@/components/ui/BrandMark";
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
              {c.offices.map((o) => (
                <p key={o.id}><span className="block text-xs uppercase tracking-[0.14em] opacity-60">{o.name}</span>{o.address}</p>
              ))}
              <p><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${c.phone}`} className="link-underline">{c.phone}</a></p>
              <p className="opacity-60">{c.hours}</p>
            </address>
            <ul className="mt-6 flex flex-wrap gap-3">
              {[
                { href: siteConfig.social.instagram, label: "Instagram", Icon: Instagram },
                { href: siteConfig.social.facebook, label: "Facebook", Icon: Facebook },
                { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: Linkedin },
                { href: siteConfig.social.googleMaps, label: "Google Maps", Icon: MapPin },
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

        <BrandMark variant="full" mono className="mt-20 w-full max-w-3xl opacity-[0.07]" />

        <div className="mt-10 flex flex-col gap-3 border-t border-current/15 pt-6 text-xs opacity-60 sm:flex-row sm:justify-between">
          <p>© <Year /> The Fine Arch. All rights reserved.</p>
          <p>Architecture &amp; Interior Design Studio in Karachi</p>
        </div>
      </div>
    </footer>
  );
}
