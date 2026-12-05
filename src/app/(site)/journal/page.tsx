import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { pageMetadata } from "@/config/seo";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { PageHeader } from "@/components/ui/PageHeader";
import { PostCard } from "@/components/ui/PostCard";
import { getPosts } from "@/services/content";

export const metadata: Metadata = pageMetadata({
  title: "Architecture & Interior Design Journal",
  description: "Articles on architecture, interior design, materials and space planning from The Fine Arch studio in Karachi.",
  path: "/journal",
});

export default async function JournalPage() {
  const posts = await getPosts();
  const [first, ...rest] = posts;
  return (
    <>
      <PageSchema type="CollectionPage" name="Architecture & interior design journal" description="Articles from The Fine Arch." path="/journal" breadcrumb={[{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }]} />
      <PageHeader eyebrow="Journal" title={"Notes on\ndesign & craft"} emphasis={["craft"]} intro="Essays, guides and studio notes. Demonstration articles — replace with your own writing." />
      <div className="container-x pb-28">
        {first ? (
          <>
            <h2 className="sr-only">Latest articles</h2>
            <PostCard post={first} large />
            <div className="mt-24 grid gap-x-10 gap-y-20 md:grid-cols-2">{rest.map((p) => <PostCard key={p.id} post={p} />)}</div>
          </>
        ) : <p className="text-muted">No articles published yet.</p>}
      </div>
      <ContactCTA />
    </>
  );
}
