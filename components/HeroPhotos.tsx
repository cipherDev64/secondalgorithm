"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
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

// Which way each print flies as you scroll: sideways, up or down, and how hard it spins.
const flights = [
  { x: -34, y: -16, ry: -65, rx: 24, from: 0 },
  { x: 36, y: -14, ry: 70, rx: 18, from: 0.06 },
  { x: -32, y: 20, ry: -50, rx: -30, from: 0.1 },
  { x: 34, y: 22, ry: 58, rx: -26, from: 0.03 },
];

function FloatingPrint({
  snap,
  i,
  progress,
  px,
  py,
}: {
  snap: Snap;
  i: number;
  progress: MotionValue<number>;
  px: MotionValue<number>;
  py: MotionValue<number>;
}) {
  const s = spots[i % spots.length];
  const f = flights[i % flights.length];
  // Flight: toward and past the viewer. `perspective` is 1000px, so 900px is right in your face.
  const t = useTransform(progress, [f.from, f.from + 0.6], [0, 1]);
  const z = useTransform(t, (v) => v * v * 860);
  const x = useTransform(t, (v) => `${v * v * f.x * 0.4}vw`);
  const y = useTransform(t, (v) => `${v * v * f.y * 0.4}vh`);
  const opacity = useTransform(t, [0.8, 1], [1, 0]);
  // The pointer looks round them: nearer prints shift further.
  const depth = 0.6 + (i % 3) * 0.35;
  const rotateY = useTransform([t, px], ([v, m]: number[]) => v * f.ry + m * 14 * depth);
  const rotateX = useTransform([t, py], ([v, m]: number[]) => v * f.rx - m * 12 * depth);
  const dx = useTransform(px, (m) => m * -22 * depth);
  const dy = useTransform(py, (m) => m * -16 * depth);

  return (
    <motion.div style={{ x, y, z, rotateX, rotateY, opacity }} className={`absolute ${s.pos} z-0 w-[clamp(150px,13vw,196px)]`}>
      <motion.div style={{ x: dx, y: dy }}>
        <motion.div
          drag
          dragMomentum={false}
          initial={{ opacity: 0, y: 60, rotate: s.rot * 3, rotateY: f.ry * 1.6, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, rotate: s.rot, rotateY: 0, scale: 1 }}
          whileDrag={{ rotate: 0, scale: 1.08, zIndex: 30 }}
          transition={{ type: "spring", stiffness: 70, damping: 14, delay: 0.35 + i * 0.12 }}
          data-cursor={ui.cursorDrag}
          className="cursor-grab touch-none active:cursor-grabbing"
        >
          <Print snap={snap} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// Prints from the work, hung in 3D around the hero. Pick one up and move it, or scroll and they fly
// past you. On small screens they fan out under the buttons instead.
export function HeroPhotos({ snaps, progress }: { snaps: Snap[]; progress: MotionValue<number> }) {
  const [wide, setWide] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 16 });
  const py = useSpring(my, { stiffness: 60, damping: 16 });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!wide || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.buttons) return; // hold still while something is being dragged
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [wide, mx, my]);

  if (!wide) return null;
  return (
    <div aria-hidden="true" className="absolute inset-0 [perspective:1000px]">
      {snaps.map((snap, i) => (
        <FloatingPrint key={snap.caption} snap={snap} i={i} progress={progress} px={px} py={py} />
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
