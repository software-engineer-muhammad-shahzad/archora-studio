"use client";
import { Button } from "@/components/ui/Button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="container-x flex min-h-svh flex-col justify-center pb-20 pt-40" role="alert">
      <p className="t-eyebrow mb-6 text-accent-ink">Something went wrong</p>
      <h1 className="t-h1">An unexpected <span className="italic-serif">error</span> occurred.</h1>
      {error.digest && <p className="mt-6 text-xs text-muted">Reference: {error.digest}</p>}
      <div className="mt-10"><Button onClick={reset}>Try again</Button></div>
    </section>
  );
}
