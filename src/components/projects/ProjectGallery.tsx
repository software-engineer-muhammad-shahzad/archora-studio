"use client";
import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { RevealImage } from "@/components/animations/RevealImage";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

const spans = ["md:col-span-8", "md:col-span-4 md:mt-32", "md:col-span-5", "md:col-span-7 md:mt-20"];
const aspects = ["aspect-[4/3]", "aspect-[3/4]", "aspect-[4/5]", "aspect-[4/3]"];

export function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <ul className="grid gap-6 md:grid-cols-12 md:gap-10" aria-label={`${title} gallery`}>
        {images.map((src, i) => (
          <li key={src + i} className={cn("list-none", spans[i % spans.length])}>
            <button type="button" onClick={() => setIndex(i)} data-cursor="view" data-cursor-label="Expand" aria-label={`Open image ${i + 1} of ${images.length} in full screen`} className="group relative block w-full text-left">
              <RevealImage className={cn("bg-line", aspects[i % aspects.length])}>
                <div className="relative size-full overflow-hidden">
                  <Image src={src} alt={`${title} — view ${i + 1}`} fill sizes="(min-width:768px) 60vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />
                </div>
              </RevealImage>
              <span aria-hidden className="absolute bottom-4 right-4 z-20 grid size-11 place-items-center rounded-full bg-bg/90 text-fg opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"><Maximize2 className="size-4" /></span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={images} index={index} title={title} onChange={setIndex} />
    </>
  );
}
