import { RevealText } from "@/components/animations/RevealText";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("t-eyebrow flex items-center gap-4 text-accent-ink", className)}>
      <span aria-hidden className="h-px w-10 bg-current" />
      {children}
    </p>
  );
}

interface Props { eyebrow?: string; title: string; emphasis?: string[]; className?: string; as?: "h1" | "h2"; size?: "h1" | "h2" }

export function SectionHeading({ eyebrow, title, emphasis, className, as = "h2", size = "h2" }: Props) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <RevealText as={as} text={title} emphasis={emphasis} className={size === "h1" ? "t-h1" : "t-h2"} />
    </div>
  );
}
