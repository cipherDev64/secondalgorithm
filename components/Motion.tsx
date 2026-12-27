"use client";

import Image from "next/image";
import Lenis from "lenis";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Photo } from "@/content/images";

// Everything here animates opacity and transform (plus colour on one paragraph), so it stays smooth.
export const ease = [0.22, 1, 0.36, 1] as const;
const spring = { type: "spring", stiffness: 260, damping: 26, mass: 0.6 } as const;

// Smooth, inertial scrolling. Skipped for reduced-motion users, who keep native scrolling.
function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -110 }, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  return null;
}

// reducedMotion="user" turns transform animations off for people who ask for less motion.
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      {children}
    </MotionConfig>
  );
}

const tags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  li: motion.li,
  ul: motion.ul,
  span: motion.span,
};

// Fades and rises a little as it scrolls into view. `hero` plays on load without the fade so the LCP paints at once.
export function Reveal({
  as = "div",
  id,
  className,
  delay = 0,
  hero = false,
  children,
}: {
  as?: keyof typeof tags;
  id?: string;
  className?: string;
  delay?: number;
  hero?: boolean;
  children: ReactNode;
}) {
  const Tag = tags[as];
  if (hero) {
    return (
      <Tag
        id={id}
        className={className}
        initial={{ y: 22 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, ease, delay }}
      >
        {children}
      </Tag>
    );
  }
  return (
    <Tag
      id={id}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </Tag>
  );
}

// Section heading: each line fades and rises as it scrolls into view.
export function SplitHeading({
  text,
  id,
  className,
  as = "h2",
}: {
  text: string | string[];
  id?: string;
  className?: string;
  as?: "h2" | "h3" | "p";
}) {
  const lines = Array.isArray(text) ? text : [text];
  return (
    <Reveal as={as} id={id} className={className}>
      {lines.map((line, i) => (
        <span key={line} className="md:block">
          {line}
          {i < lines.length - 1 ? " " : ""}
        </span>
      ))}
    </Reveal>
  );
}

// A photo in a rounded frame. It holds still: the page scrolls past it.
export function PhotoFrame({
  photo,
  className = "",
  sizes = "100vw",
  priority = false,
  rounded = true,
}: {
  photo: Photo;
  className?: string;
  sizes?: string;
  priority?: boolean;
  rounded?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-card ${rounded ? "rounded-tile" : ""} ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  // Grey to ink: the grey state still passes WCAG AA on the light base.
  const color = useTransform(progress, range, ["#6b665e", "#141414"]);
  return <motion.span style={{ color }}>{word} </motion.span>;
}

// Paragraph whose words light up one by one as it scrolls through the viewport.
export function WordReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  if (reduce) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

// Accessible accordion card: a real button, aria-expanded, and a smooth open and close.
export function FaqItem({ q, a, id, defaultOpen = false }: { q: string; a: string; id: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <li className="rounded-tile bg-card">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          onClick={() => setOpen((v) => !v)}
          className="t-sm flex w-full items-center justify-between gap-5 rounded-tile px-5 py-5 text-left md:px-7 md:py-6"
        >
          {q}
          <span
            aria-hidden="true"
            className={`relative grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-200 ${open ? "bg-vermilion text-ink" : "bg-card-hi text-text"}`}
          >
            <span className="absolute h-0.5 w-3.5 rounded-full bg-current" />
            <motion.span animate={{ rotate: open ? 0 : 90 }} transition={spring} className="absolute h-0.5 w-3.5 rounded-full bg-current" />
          </span>
        </button>
      </h3>
      <motion.section
        id={`${id}-panel`}
        aria-labelledby={`${id}-button`}
        initial={false}
        animate={open ? { height: "auto", opacity: 1, visibility: "visible" } : { height: 0, opacity: 0, transitionEnd: { visibility: "hidden" } }}
        transition={{ duration: 0.35, ease }}
        className="overflow-hidden"
      >
        <p className="max-w-2xl px-5 pb-6 leading-relaxed text-soft md:px-7 md:pb-7">{a}</p>
      </motion.section>
    </li>
  );
}
