import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { siteConfig, whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start your project with Archora Studio — send an enquiry or book a design consultation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const c = siteConfig.contact;
  const items = [
    { Icon: Mail, label: "Email", value: c.email, href: `mailto:${c.email}` },
    { Icon: Phone, label: "Phone", value: c.phone, href: `tel:${c.phone.replace(/[^+\d]/g, "")}` },
    { Icon: MessageCircle, label: "WhatsApp", value: "Message us directly", href: whatsappLink(), external: true },
    { Icon: InstagramIcon, label: "Instagram", value: "@archora.studio", href: siteConfig.social.instagram, external: true },
  ];
  return (
    <>
      <PageHeader eyebrow="Contact" title={"Let's talk about\nyour project"} emphasis={["project"]} intro="Tell us about your site, ambitions and timeline. We respond to every enquiry personally." />

      <section className="container-x grid gap-20 pb-28 lg:grid-cols-12">
        <div id="consultation" className="scroll-mt-28 lg:col-span-7"><ContactForm /></div>

        <aside className="space-y-12 lg:col-span-4 lg:col-start-9" aria-label="Studio details">
          <ul className="space-y-6">
            {items.map(({ Icon, label, value, href, external }) => (
              <li key={label}>
                <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:bg-accent group-hover:text-[#141414]"><Icon className="size-[18px]" aria-hidden /></span>
                  <span><span className="t-eyebrow block text-muted">{label}</span><span className="link-underline">{value}</span></span>
                </a>
              </li>
            ))}
            <li className="flex items-start gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-full border border-line"><MapPin className="size-[18px]" aria-hidden /></span><address className="not-italic"><span className="t-eyebrow block text-muted">Studio</span>{c.address}</address></li>
            <li className="flex items-start gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-full border border-line"><Clock className="size-[18px]" aria-hidden /></span><span><span className="t-eyebrow block text-muted">Hours</span>{c.hours}</span></li>
          </ul>
        </aside>
      </section>

      <section aria-label="Studio location" className="container-x pb-28">
        <div className="relative aspect-[4/3] overflow-hidden border border-line sm:aspect-[21/9]">
          <iframe
            title={`Map showing ${siteConfig.map.query}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.map.query)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 size-full grayscale contrast-[1.05] dark:invert dark:hue-rotate-180"
          />
        </div>
        <p className="mt-3 text-xs text-muted">Map location is configurable via NEXT_PUBLIC_MAP_QUERY.</p>
      </section>
    </>
  );
}
