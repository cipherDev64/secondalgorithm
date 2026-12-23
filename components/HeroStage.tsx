"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { HeroPhotos, type Snap } from "./HeroPhotos";
import { useHeroPinned } from "./useHeroPinned";
import { useStageOn } from "@/lib/scene";

// The hero holds still for most of a screen while you scroll (see .hero-pin in globals.css): the prints
// fly out past you, the headline falls back into the distance, and the 3D logo behind turns and comes apart.
// Small screens and reduced motion get an ordinary section.
export function HeroStage({ snaps, children }: { snaps: Snap[]; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const pinned = useHeroPinned();
  const staged = useStageOn();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Zero whenever the hero isn't pinned, so resizing the window mid-exit always brings everything back.
  const gate = useMotionValue(0);
  useEffect(() => gate.set(pinned ? 1 : 0), [gate, pinned]);
  const p = useTransform([scrollYProgress, gate], ([v, g]: number[]) => v * g);
  const z = useTransform(p, [0.05, 0.85], [0, -900]);
  const rotateX = useTransform(p, [0.05, 0.85], [0, 38]);
  const opacity = useTransform(p, [0.3, 0.72], [1, 0]);
  const visibility = useTransform(p, (v) => (v > 0.74 ? "hidden" : "visible"));

  return (
    <section id="top" ref={ref} className="hero-pin relative">
      <div className="hero-hold relative flex min-h-svh flex-col justify-start overflow-hidden pt-[35svh] pb-28 lg:justify-end lg:pt-40 lg:pb-14">
        <div aria-hidden="true" data-stage="hero" className="absolute top-[10svh] left-1/2 aspect-square w-[min(62vw,28svh)] -translate-x-1/2 lg:top-[13svh] lg:w-[min(92vw,56svh)]">
          {/* The flat mark holds the place until the 3D one arrives, and stays where 3D is off. */}
          <Image
            src="/logo/mark-light.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 56vh, 28vh"
            className={`scale-[0.86] object-contain transition-opacity duration-500 ${staged ? "opacity-0" : "opacity-15"}`}
          />
        </div>
        <HeroPhotos snaps={snaps} progress={p} />
        <div className="frame relative z-10 [perspective:1000px] pointer-events-none [&_a]:pointer-events-auto">
          <motion.div
            style={{ z, rotateX, opacity, visibility }}
            className="hero-copy flex flex-col items-center text-center"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
