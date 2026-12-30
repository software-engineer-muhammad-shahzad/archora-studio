import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { pageMetadata } from "@/config/seo";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { siteConfig, whatsappLink } from "@/config/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Book a Design Consultation",
  description: "Contact The Fine Arch — offices in Bahria Town and DHA Phase 6, Karachi. WhatsApp us, send a project enquiry or book a design consultation.",
  path: "/contact",
});

export default function ContactPage() {
  const c = siteConfig.contact;
  const items = [
    { Icon: Mail, label: "Email", value: c.email, href: `mailto:${c.email}` },
    { Icon: Mail, label: "Email (alt.)", value: c.secondaryEmail, href: `mailto:${c.secondaryEmail}` },
    { Icon: MessageCircle, label: "Phone / WhatsApp", value: c.phone, href: whatsappLink(), external: true },
    { Icon: InstagramIcon, label: "Instagram", value: "@thefinearchkhi", href: siteConfig.social.instagram, external: true },
  ];
  return (
    <>
      <PageSchema type="ContactPage" name="Contact The Fine Arch" description="Contact details and enquiry form for The Fine Arch." path="/contact" breadcrumb={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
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
            {c.offices.map((o) => (
              <li key={o.id} className="flex items-start gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-full border border-line"><MapPin className="size-[18px]" aria-hidden /></span><address className="not-italic"><span className="t-eyebrow block text-muted">{o.name}</span>{o.address}{"directionsUrl" in o && (<a href={o.directionsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-1 block w-fit text-accent-ink">Get directions</a>)}</address></li>
            ))}
            <li className="flex items-start gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-full border border-line"><Clock className="size-[18px]" aria-hidden /></span><span><span className="t-eyebrow block text-muted">Hours</span>{c.hours}</span></li>
          </ul>
        </aside>
      </section>

      <section aria-label="Office locations" className="container-x pb-28">
        <div className="grid gap-8 md:grid-cols-2">
          {c.offices.map((o) => (
            <figure key={o.id}>
              <div className="relative aspect-[4/3] overflow-hidden border border-line">
                <iframe
                  title={`Map showing the ${o.name}, ${o.mapQuery}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(o.mapQuery)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 size-full grayscale contrast-[1.05] dark:invert dark:hue-rotate-180"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted">{o.name} — {o.address}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
