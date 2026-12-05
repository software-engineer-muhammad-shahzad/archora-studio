import { Button } from "@/components/ui/Button";
import { TLink } from "@/components/animations/PageTransition";


export function NotFoundView() {
  return (
    <section className="container-x flex min-h-svh flex-col justify-center pb-20 pt-40">
      <p className="t-eyebrow mb-6 text-accent-ink">Error 404</p>
      <h1 className="t-display"><span aria-hidden>404</span><span className="sr-only">Page not found</span></h1>
      <p className="t-h3 mt-10 max-w-xl">This page seems to have been <span className="italic-serif">demolished</span> — or perhaps it was never built.</p>
      <div className="mt-12 flex flex-wrap items-center gap-6">
        <Button href="/">Back to home</Button>
        <TLink href="/projects" className="link-underline text-[0.78rem] uppercase tracking-[0.16em]">Browse projects</TLink>
        <TLink href="/contact" className="link-underline text-[0.78rem] uppercase tracking-[0.16em]">Contact us</TLink>
      </div>
    </section>
  );
}
