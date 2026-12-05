import type { CSSProperties } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const assets = {
  mark: { color: "/brand/tfa-color-mark.png", mask: "/brand/tfa-mask.png", w: 668, h: 334 },
  wordmark: { color: "/brand/tfa-color-wordmark.png", mask: "/brand/tfa-wordmark-mask.png", w: 696, h: 74 },
  full: { color: "/brand/tfa-color-full.png", mask: "/brand/tfa-full-mask.png", w: 718, h: 436 },
} as const;

type Plate = boolean | "dark";

/**
 * The Fine Arch logo in its original colours (navy + grey). Never recolour it.
 * The navy disappears on dark surfaces, so pass `plate` to seat it on a light tile
 * (`plate="dark"` adds the tile only in the dark theme).
 * `mono` renders a one-colour mask that follows currentColor — only for faint decorative watermarks.
 * Size it with a height or width class.
 */
export function BrandMark({ variant = "mark", className, plate, mono }: { variant?: keyof typeof assets; className?: string; plate?: Plate; mono?: boolean }) {
  const a = assets[variant];
  if (mono) {
    const style: CSSProperties = {
      aspectRatio: `${a.w} / ${a.h}`,
      WebkitMaskImage: `url(${a.mask})`, maskImage: `url(${a.mask})`,
      WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
      WebkitMaskSize: "contain", maskSize: "contain",
      WebkitMaskPosition: "center", maskPosition: "center",
    };
    return <span aria-hidden className={cn("block bg-current", className)} style={style} />;
  }
  const img = <Image src={a.color} alt="" aria-hidden unoptimized width={a.w} height={a.h} priority={variant !== "wordmark"} className={cn("block w-auto max-w-none shrink-0", className)} />;
  if (!plate) return img;
  return <span className={cn("inline-flex rounded-md", plate === true ? "bg-[#f7f7f7] p-1.5" : "dark:bg-[#f7f7f7] dark:p-1.5")}>{img}</span>;
}
