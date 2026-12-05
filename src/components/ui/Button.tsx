import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { TLink } from "@/components/animations/PageTransition";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "light" | "ghost";

const base =
  "group/btn relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-3 text-[0.78rem] font-medium uppercase tracking-[0.16em] transition-colors duration-500 focus-visible:outline-offset-4 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  solid: "bg-fg text-bg hover:text-[#141414] [--fill:var(--accent)]",
  outline: "border border-current text-fg hover:text-[#141414] [--fill:var(--accent)]",
  light: "border border-white/60 text-white hover:text-[#141414] [--fill:#f5f2eb]",
  ghost: "text-fg hover:text-bg [--fill:var(--fg)] px-5",
};

interface Common { variant?: Variant; icon?: boolean; className?: string; children: ReactNode }
type AnchorProps = Common & { href: string } & Omit<ComponentProps<"a">, "href" | "className" | "children">;
type ButtonProps = Common & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

export function Button(props: AnchorProps | ButtonProps) {
  const { variant = "solid", icon = true, className, children } = props;
  const inner = (
    <>
      <span aria-hidden className="absolute inset-0 -z-0 translate-y-[101%] rounded-[50%_50%_0_0/100%_100%_0_0] bg-[var(--fill)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-y-0 group-hover/btn:rounded-none" />
      <span className="relative z-10">{children}</span>
      {icon && <ArrowUpRight aria-hidden className="relative z-10 size-4 transition-transform duration-500 group-hover/btn:rotate-45" />}
    </>
  );
  const cls = cn(base, variants[variant], className);
  if (props.href !== undefined) {
    const { href, variant: _v, icon: _i, className: _c, children: _ch, ...rest } = props;
    void _v; void _i; void _c; void _ch;
    const external = /^(https?:|mailto:|tel:)/.test(href);
    return external ? (
      <a href={href} className={cls} {...(rest as ComponentProps<"a">)} {...(/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
    ) : (
      <TLink href={href} className={cls} {...(rest as Omit<ComponentProps<"a">, "ref">)}>{inner}</TLink>
    );
  }
  const { variant: _v, icon: _i, className: _c, children: _ch, ...rest } = props;
  void _v; void _i; void _c; void _ch;
  return <button type="button" className={cls} {...(rest as ComponentProps<"button">)}>{inner}</button>;
}
