"use client";

import { motion, useScroll, useTransform, useVelocity, useSpring } from "motion/react";
import { useId } from "react";
import { ui } from "@/content/pages";
import { Magnetic } from "./Motion";

// A circular call-to-action: the label runs round the rim and turns with scroll (faster when you
// scroll faster); the arrow in the middle tilts on hover.
export function Badge({ href, text, size = 176 }: { href: string; text: string; size?: number }) {
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { damping: 40, stiffness: 300 });
  const base = useTransform(scrollY, (y) => y * 0.12);
  const kick = useTransform(v, [-2000, 2000], [-40, 40]);
  const rotate = useTransform(() => base.get() + kick.get());
  const ring = `${text} · ${text} · ${text} · `;
  const pathId = `ring-${useId().replace(/:/g, "")}`;

  return (
    <Magnetic strength={0.35}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor={ui.cursorBook}
        className="group relative grid place-items-center rounded-full bg-vermilion text-on-accent"
        style={{ width: size, height: size }}
      >
        <motion.svg aria-hidden="true" viewBox="0 0 200 200" style={{ rotate }} className="absolute inset-0 size-full">
          <defs>
            <path id={pathId} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          <text className="fill-current" style={{ fontSize: 13.5, letterSpacing: "0.22em", fontWeight: 500 }}>
            <textPath href={`#${pathId}`}>{ring.toUpperCase()}</textPath>
          </text>
        </motion.svg>
        <span className="sr-only">{text}</span>
        <span
          aria-hidden="true"
          className="display text-5xl font-light leading-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45"
        >
          →
        </span>
      </a>
    </Magnetic>
  );
}
