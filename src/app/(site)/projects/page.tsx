import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { pageMetadata } from "@/config/seo";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { PageHeader } from "@/components/ui/PageHeader";
import { getCategories, getProjects } from "@/services/content";

export const metadata: Metadata = pageMetadata({
  title: "Residential & Commercial Architecture Projects",
  description: "Explore residential and commercial architecture and interior projects by The Fine Arch — from a DHA Karachi apartment design-and-build to bank branches and cafés.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const [projects, categories] = await Promise.all([getProjects(), getCategories()]);
  return (
    <>
      <PageSchema type="CollectionPage" name="Architecture & interior design projects" description="Residential and commercial projects by The Fine Arch." path="/projects" breadcrumb={[{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }]} />
      <PageHeader eyebrow="Portfolio" title={"Projects &\nPortfolio"} emphasis={["Portfolio"]} intro="A selection of built and in-progress work across residential and commercial architecture and interior design." />
      <ProjectsExplorer projects={projects} categories={categories} />
      <ContactCTA />
    </>
  );
}
