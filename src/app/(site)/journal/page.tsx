import type { Metadata } from "next";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { PageHeader } from "@/components/ui/PageHeader";
import { PostCard } from "@/components/ui/PostCard";
import { getPosts } from "@/services/content";

export const metadata: Metadata = {
  title: "Journal",
  description: "Thoughts on architecture, interiors, materials and the craft of designing spaces — from the Archora Studio journal.",
  alternates: { canonical: "/journal" },
};

export default async function JournalPage() {
  const posts = await getPosts();
  const [first, ...rest] = posts;
  return (
    <>
      <PageHeader eyebrow="Journal" title={"Notes on\ndesign & craft"} emphasis={["craft"]} intro="Essays, guides and studio notes. Demonstration articles — replace with your own writing." />
      <div className="container-x pb-28">
        {first ? (
          <>
            <PostCard post={first} large />
            <div className="mt-24 grid gap-x-10 gap-y-20 md:grid-cols-2">{rest.map((p) => <PostCard key={p.id} post={p} />)}</div>
          </>
        ) : <p className="text-muted">No articles published yet.</p>}
      </div>
      <ContactCTA />
    </>
  );
}
