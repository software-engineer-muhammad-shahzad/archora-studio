import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import { ServicesList } from "./ServicesList";

export function HomeServices() {
  return (
    <section aria-labelledby="services-title" className="section-y">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div id="services-title"><SectionHeading eyebrow="What we do" title={"Services &\nExpertise"} emphasis={["Expertise"]} /></div>
          <div><Button href="/services" variant="outline">All services</Button></div>
        </div>
        <ServicesList services={services} />
      </div>
    </section>
  );
}
