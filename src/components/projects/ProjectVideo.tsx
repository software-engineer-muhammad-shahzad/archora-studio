/** Renders a project film: YouTube / Vimeo embed, or a self-hosted / direct video file. */
function embedUrl(src: string): string | null {
  try {
    const u = new URL(src, "https://x.invalid");
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}`;
    if (host === "youtube.com" || host === "m.youtube.com") {
      const id = u.searchParams.get("v") ?? u.pathname.split("/").filter(Boolean).pop();
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (host === "vimeo.com") return `https://player.vimeo.com/video/${u.pathname.split("/").filter(Boolean).pop()}`;
  } catch {}
  return null;
}

export function ProjectVideo({ src, title, poster }: { src: string; title: string; poster: string }) {
  const embed = embedUrl(src);
  return (
    <div className="aspect-video w-full overflow-hidden bg-dark">
      {embed ? (
        <iframe src={embed} title={`${title} — film`} loading="lazy" allow="fullscreen; picture-in-picture; encrypted-media" allowFullScreen className="size-full border-0" />
      ) : (
        <video controls playsInline preload="metadata" poster={poster} className="size-full object-contain" aria-label={`${title} — film`}>
          <source src={src} />
        </video>
      )}
    </div>
  );
}
