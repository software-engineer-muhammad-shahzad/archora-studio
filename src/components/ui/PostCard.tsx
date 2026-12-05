import Image from "next/image";
import { TLink } from "@/components/animations/PageTransition";
import { RevealImage } from "@/components/animations/RevealImage";
import { cn, formatDate } from "@/lib/utils";
import type { Post } from "@/types";

export function PostCard({ post, large, className }: { post: Post; large?: boolean; className?: string }) {
  return (
    <article className={cn("group", className)}>
      <TLink href={`/journal/${post.slug}`} data-cursor="view" data-cursor-label="Read" className={cn("block", large && "grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-14")}>
        <RevealImage className={cn("bg-line", large ? "aspect-[16/11] lg:col-span-8" : "aspect-[4/3]")}>
          <div className="relative size-full overflow-hidden">
            <Image src={post.cover} alt="" fill sizes={large ? "(min-width:1024px) 66vw, 100vw" : "(min-width:768px) 50vw, 100vw"} className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" />
          </div>
        </RevealImage>
        <div className={cn("mt-6", large && "mt-0 lg:col-span-4")}>
          <p className="t-eyebrow text-accent-ink">{post.category} · {post.readTime} min read</p>
          <h3 className={cn("mt-3", large ? "t-h2" : "t-h3")}>{post.title}</h3>
          <p className="mt-4 text-muted">{post.excerpt}</p>
          <p className="mt-5 text-xs uppercase tracking-[0.16em] text-muted"><time dateTime={post.date}>{formatDate(post.date)}</time></p>
        </div>
      </TLink>
    </article>
  );
}
