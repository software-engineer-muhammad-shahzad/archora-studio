import type { Metadata } from "next";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { PageHeader } from "@/components/ui/PageHeader";
import { getCategories, getProjects } from "@/services/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected architecture and interior design projects by Archora Studio — residential, commercial, hospitality and luxury spaces.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const [projects, categories] = await Promise.all([getProjects(), getCategories()]);
  return (
    <>
      <PageHeader eyebrow="Portfolio" title={"Projects &\nPortfolio"} emphasis={["Portfolio"]} intro="A selection of built and in-progress work across residential, commercial, hospitality and interior design. Demonstration projects with placeholder imagery." />
      <ProjectsExplorer projects={projects} categories={categories} />
      <ContactCTA />
    </>
  );
}
