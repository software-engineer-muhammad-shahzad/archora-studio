"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { RevealText } from "@/components/animations/RevealText";
import { Magnetic } from "@/components/animations/Magnetic";
import { useIntroDone } from "@/components/animations/Preloader";
import { Button } from "@/components/ui/Button";
import { EASE_OUT_EXPO } from "@/lib/utils";

export function Hero() {
  const done = useIntroDone();
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [sound, setSound] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const [mountVideo, setMountVideo] = useState(false);

  // Performance: the poster image is the LCP element, so the 5 MB film only starts loading after the page has finished loading.
  useEffect(() => {
    if (reduced) return;
    const start = () => window.setTimeout(() => setMountVideo(true), 400);
    if (document.readyState === "complete") { const id = start(); return () => window.clearTimeout(id); }
    let id = 0;
    const onLoad = () => { id = start(); };
    window.addEventListener("load", onLoad, { once: true });
    return () => { window.removeEventListener("load", onLoad); window.clearTimeout(id); };
  }, [reduced]);

  // Browsers only autoplay muted video, so sound is opt-in. Pause (and silence) when the hero is off-screen.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) void v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, [mountVideo]);

  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = sound;
    if (!v.muted) v.volume = 1;
    void v.play().catch(() => {});
    setSound(!sound);
  };

  // Scroll-driven parallax: image drifts slower than the page, copy fades up and out.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(media.current, { yPercent: 18, ease: "none", scrollTrigger: st });
        gsap.to(copy.current, { yPercent: -14, opacity: 0.1, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Introduction" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-[#161c2b] text-white">
      <div ref={media} className="absolute inset-x-0 -top-[2%] -z-10 h-[112%] will-change-transform">
        <motion.div initial={{ scale: reduced ? 1 : 1.18 }} animate={{ scale: done || reduced ? 1 : 1.18 }} transition={{ duration: 2.4, ease: EASE_OUT_EXPO }} className="size-full">
          <Image src="/images/projects/dha-residence-01.jpg" alt="Contemporary residence in DHA, Karachi, with stone cladding, timber soffits and a cantilevered roof" fill priority sizes="100vw" quality={80} className="object-cover" />
          {!reduced && mountVideo && (
            <video
              ref={video}
              autoPlay muted loop playsInline preload="auto" aria-hidden poster="/images/hero-poster.jpg"
              onPlaying={() => setVideoReady(true)}
              className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${videoReady ? "opacity-100" : "opacity-0"}`}
            >
              <source src="/videos/hero.mp4" type="video/mp4" />
            </video>
          )}
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0e1320]/75 via-[#0e1320]/25 to-[#0e1320]/50" />
      </div>

      <div ref={copy} className="container-x pb-28 pt-40 sm:pb-32">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={done || reduced ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.2 }} className="t-eyebrow mb-8 flex items-center gap-4 text-white/80">
          <span aria-hidden className="h-px w-10 bg-white/70" /> Architecture &amp; Interior Design Studio
        </motion.p>
        <h1 className="t-display max-w-[16ch] sm:max-w-none">
          <RevealText inView={false} start={done} delay={0.15} stagger={0.09} text={"Designing Spaces.\nDefining Experiences."} emphasis={["Experiences."]} />
        </h1>
        <div className="mt-10 flex flex-col gap-8 sm:mt-14 md:flex-row md:items-end md:justify-between">
          <motion.p initial={{ opacity: 0, y: 24 }} animate={done || reduced ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.5, ease: EASE_OUT_EXPO }} className="t-lead max-w-md text-white/85">
            We create thoughtful architectural and interior spaces that balance beauty, functionality, and timeless design.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={done || reduced ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.65, ease: EASE_OUT_EXPO }}>
            <Magnetic><Button href="/projects" variant="light">Explore projects</Button></Magnetic>
          </motion.div>
        </div>
      </div>

      {!reduced && videoReady && (
        <button
          type="button" onClick={toggleSound} aria-pressed={sound} aria-label={sound ? "Sound on, press to mute the film" : "Sound off, press to play the film with sound"}
          className="absolute right-6 top-24 z-10 inline-flex h-11 items-center gap-2.5 rounded-full border border-white/40 bg-black/25 px-4 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black sm:top-auto sm:bottom-6 sm:right-24 lg:right-32"
        >
          {sound ? <Volume2 className="size-4" aria-hidden /> : <VolumeX className="size-4" aria-hidden />}
          {sound ? "Sound on" : "Sound off"}
        </button>
      )}

      <div aria-hidden className="absolute bottom-6 right-6 hidden items-center gap-4 text-[0.68rem] uppercase tracking-[0.22em] text-white/70 sm:flex lg:right-12">
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-16 w-px overflow-hidden bg-white/25"><span className="animate-scroll-line absolute inset-0 bg-white" /></span>
      </div>
    </section>
  );
}
