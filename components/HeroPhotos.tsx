"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Photo } from "@/content/images";
import { ui } from "@/content/pages";

export type Snap = { photo: Photo; caption: string; tag: string };

// Where each print sits around the headline on wide screens, and its resting tilt.
const spots = [
  { pos: "left-[2.5%] top-[19%]", rot: -8 },
  { pos: "right-[3%] top-[15%]", rot: 7 },
  { pos: "left-[6%] bottom-[8%]", rot: 5 },
  { pos: "right-[7%] bottom-[6%]", rot: -6 },
];

const ease = [0.22, 1, 0.36, 1] as const;

function Print({ snap, className = "", priority = false }: { snap: Snap; className?: string; priority?: boolean }) {
  return (
    <figure className={`rounded-[10px] border border-white/10 bg-card-hi p-2 pb-0 shadow-[0_16px_32px_-16px_rgba(0,0,0,0.7)] ${className}`}>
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

function FloatingPrint({ snap, i }: { snap: Snap; i: number }) {
  const s = spots[i % spots.length];
  return (
    <div className={`absolute ${s.pos} z-0 w-[clamp(150px,13vw,196px)]`}>
      <motion.div
        drag
        dragMomentum={false}
        initial={{ opacity: 0, y: 12, rotate: s.rot }}
        animate={{ opacity: 1, y: 0, rotate: s.rot }}
        whileDrag={{ rotate: 0, zIndex: 30 }}
        transition={{ duration: 0.4, ease, delay: 0.3 + i * 0.05 }}
        data-cursor={ui.cursorDrag}
        className="cursor-grab touch-none active:cursor-grabbing"
      >
        <Print snap={snap} />
      </motion.div>
    </div>
  );
}

// Prints from the work, placed around the hero. They hold still; you can pick one up and move it.
// On small screens they fan out under the buttons instead.
export function HeroPhotos({ snaps }: { snaps: Snap[] }) {
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (!wide) return null;
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {snaps.map((snap, i) => (
        <FloatingPrint key={snap.caption} snap={snap} i={i} />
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
          initial={{ y: 12, rotate: tilt[i] }}
          animate={{ y: i === 1 ? -14 : 0, rotate: tilt[i] }}
          transition={{ duration: 0.4, ease, delay: 0.3 + i * 0.05 }}
          className={`w-[34vw] max-w-[180px] ${i ? "-ml-[7vw]" : ""} ${i === 1 ? "z-10" : ""}`}
        >
          <Print snap={snap} priority />
        </motion.div>
      ))}
    </div>
  );
}
