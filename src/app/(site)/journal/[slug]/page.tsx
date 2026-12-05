import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { RevealText } from "@/components/animations/RevealText";
import { TLink } from "@/components/animations/PageTransition";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { JsonLd } from "@/components/ui/JsonLd";
import { PostCard } from "@/components/ui/PostCard";
import { PageSchema } from "@/components/seo/PageSchema";
import { ids, pageMetadata } from "@/config/seo";
import { absoluteUrl, formatDate, paragraphs } from "@/lib/utils";
import { getPost, getPosts } from "@/services/content";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPost(slug);
  if (!data) return { title: "Article not found" };
  const { post } = data;
  return {
    ...pageMetadata({ title: post.title, description: post.excerpt, path: `/journal/${post.slug}`, type: "article", publishedTime: post.date, image: { url: post.cover, alt: post.title } }),
    authors: [{ name: post.author }],
  };
}

export default async function PostPage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const data = await getPost(slug);
  if (!data) notFound();
  const { post, related } = data;

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.excerpt, image: absoluteUrl(post.cover), datePublished: post.date, dateModified: post.date, author: { "@type": "Organization", name: post.author }, publisher: { "@id": ids.business }, mainEntityOfPage: absoluteUrl(`/journal/${post.slug}`) }} />
      <PageSchema name={post.title} description={post.excerpt} path={`/journal/${post.slug}`} breadcrumb={[{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }, { name: post.title, path: `/journal/${post.slug}` }]} />
      <article>
        <header className="container-x pb-14 pt-36 sm:pt-44 lg:pt-52">
          <TLink href="/journal" className="t-eyebrow link-underline mb-8 inline-block text-accent-ink">← Journal</TLink>
          <h1 className="t-h1 max-w-[20ch]"><RevealText inView={false} text={post.title} stagger={0.07} delay={0.1} /></h1>
          <p className="mt-8 text-sm text-muted">{post.category} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readTime} min read · By {post.author}</p>
        </header>
        <div className="container-x"><ParallaxImage src={post.cover} alt={post.title} priority sizes="100vw" wrapperClassName="aspect-[16/10] sm:aspect-[21/9]" amount={6} /></div>
        <div className="container-x section-y">
          <div className="mx-auto max-w-2xl space-y-7">
            <p className="t-lead font-serif text-[1.5em] leading-snug">{post.excerpt}</p>
            {paragraphs(post.content).map((block, i) =>
              block.startsWith("## ") ? <h2 key={i} className="t-h3 pt-8">{block.slice(3)}</h2> : <p key={i} className="text-[1.05rem] text-muted">{block}</p>,
            )}
            <p className="border-t border-line pt-6 text-xs italic text-muted">Demonstration article.</p>
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section aria-labelledby="more-title" className="container-x pb-28">
          <h2 id="more-title" className="t-h2 mb-14">Keep <span className="italic-serif">reading</span></h2>
          <div className="grid gap-10 md:grid-cols-2">{related.map((p) => <PostCard key={p.id} post={p} />)}</div>
        </section>
      )}
      <ContactCTA />
    </>
  );
}
