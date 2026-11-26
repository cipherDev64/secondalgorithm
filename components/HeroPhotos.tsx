"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import type { Photo } from "@/content/images";
import { ui } from "@/content/pages";

export type Snap = { photo: Photo; caption: string; tag: string };

// Where each print sits around the headline on wide screens, its resting tilt, and how far it drifts.
const spots = [
  { pos: "left-[2.5%] top-[19%]", rot: -8, depth: 1 },
  { pos: "right-[3%] top-[15%]", rot: 7, depth: 0.6 },
  { pos: "left-[6%] bottom-[8%]", rot: 5, depth: 0.75 },
  { pos: "right-[7%] bottom-[6%]", rot: -6, depth: 1.15 },
];

function Print({ snap, className = "", priority = false }: { snap: Snap; className?: string; priority?: boolean }) {
  return (
    <figure className={`rounded-[10px] border border-white/10 bg-card-hi p-2 pb-0 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)] ${className}`}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-card">
        <Image src={snap.photo.src} alt="" fill priority={priority} sizes="(min-width: 1024px) 190px, 32vw" className="pointer-events-none object-cover" draggable={false} />
      </div>
      <figcaption className="flex items-center justify-between gap-2 px-1 py-2.5 text-[0.72rem] leading-tight">
        <span className="truncate font-medium">{snap.caption}</span>
        <span className="shrink-0 text-dim">{snap.tag}</span>
      </figcaption>
    </figure>
  );
}

function FloatingPrint({ snap, i, px, py }: { snap: Snap; i: number; px: ReturnType<typeof useSpring>; py: ReturnType<typeof useSpring> }) {
  const s = spots[i % spots.length];
  const { scrollY } = useScroll();
  const x = useTransform(px, (v) => v * 46 * s.depth);
  const y = useTransform(() => py.get() * 34 * s.depth - scrollY.get() * 0.28 * s.depth);
  const rotate = useTransform(scrollY, [0, 800], [0, s.rot * 1.6]);
  return (
    <motion.div style={{ x, y, rotate }} className={`absolute ${s.pos} z-0 w-[clamp(150px,13vw,196px)]`}>
      <motion.div
        drag
        dragMomentum
        dragElastic={0.18}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
        initial={{ opacity: 0, y: 90, rotate: s.rot * 2.4, scale: 0.86 }}
        animate={{ opacity: 1, y: 0, rotate: s.rot, scale: 1 }}
        whileHover={{ scale: 1.04, rotate: s.rot * 0.4 }}
        whileDrag={{ scale: 1.08, rotate: 0, zIndex: 30 }}
        transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.5 + i * 0.12 }}
        data-cursor={ui.cursorDrag}
        className="cursor-grab touch-none active:cursor-grabbing"
      >
        <Print snap={snap} />
      </motion.div>
    </motion.div>
  );
}

// Prints from the work, scattered around the hero. They drift against the pointer and scroll, and
// you can pick them up and throw them around. On small screens they fan out under the buttons instead.
export function HeroPhotos({ snaps }: { snaps: Snap[] }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const move = (e: PointerEvent) => {
      if (reduce) return;
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener("pointermove", move);
    };
  }, [mx, my]);

  if (!wide) return null;
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {snaps.map((snap, i) => (
        <FloatingPrint key={snap.caption} snap={snap} i={i} px={px} py={py} />
      ))}
    </div>
  );
}

// The narrow-screen version: three prints fanned like a hand of cards.
export function PrintFan({ snaps }: { snaps: Snap[] }) {
  const tilt = [-9, 0, 9];
  return (
    <div aria-hidden="true" className="flex justify-center lg:hidden">
      {snaps.slice(0, 3).map((snap, i) => (
        <motion.div
          key={snap.caption}
          initial={{ y: 40, rotate: 0 }}
          animate={{ y: i === 1 ? -14 : 0, rotate: tilt[i] }}
          transition={{ type: "spring", stiffness: 110, damping: 15, delay: 0.5 + i * 0.08 }}
          className={`w-[34vw] max-w-[180px] ${i ? "-ml-[7vw]" : ""} ${i === 1 ? "z-10" : ""}`}
        >
          <Print snap={snap} priority />
        </motion.div>
      ))}
    </div>
  );
}
