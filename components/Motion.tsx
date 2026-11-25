"use client";

import Image from "next/image";
import Lenis from "lenis";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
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
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -40 }, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  return null;
}

// Hairline along the top that fills as the page scrolls.
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[80] h-px origin-left bg-vermilion"
    />
  );
}

// reducedMotion="user" turns transform animations off for people who ask for less motion.
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <ScrollProgress />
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

// Fade and rise as an element scrolls into view. `hero` plays on load without the fade so the LCP paints at once.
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
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </Tag>
  );
}

// Heading whose words rise out of a mask one after another, tilting upright as they land.
// Words listed in `italic` are set in the serif italic.
export function SplitHeading({
  text,
  id,
  className,
  as = "h2",
  italic = [],
}: {
  text: string;
  id?: string;
  className?: string;
  as?: "h2" | "h3" | "p";
  italic?: string[];
}) {
  const Tag = tags[as];
  return (
    <Tag
      id={id}
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: 0.07 }}
    >
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${italic.includes(word) ? "italic" : ""}`}
            variants={{ hidden: { y: "110%", rotate: 5 }, show: { y: "0%", rotate: 0 } }}
            transition={{ duration: 1.1, ease }}
          >
            {word}
            {" "}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

// Pulls its child gently toward the pointer, springs back on leave, and squishes on press.
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.span
      ref={ref}
      style={{ x, y }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      whileTap={{ scale: 0.95 }}
      className="inline-flex"
    >
      {children}
    </motion.span>
  );
}

// Card that lifts on hover with a soft spring.
export function Lift({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <motion.div className={className} whileHover={{ y: -6 }} whileTap={{ scale: 0.985 }} transition={spring}>
      {children}
    </motion.div>
  );
}

// A photo that drifts inside its frame as the page scrolls, and settles from a zoom as it enters.
export function ParallaxImage({
  photo,
  className = "",
  sizes = "100vw",
  priority = false,
  amount = 10,
  rounded = true,
}: {
  photo: Photo;
  className?: string;
  sizes?: string;
  priority?: boolean;
  amount?: number;
  rounded?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden bg-card ${rounded ? "rounded-[16px]" : ""} ${className}`}>
      <motion.div
        style={{ y }}
        initial={{ scale: 1.3 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease }}
        className="absolute -inset-y-[12%] inset-x-0"
      >
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </motion.div>
    </div>
  );
}

// Grows from slightly inset to full size as it scrolls into view.
export function ScaleOnScroll({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.3"] });
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [0.86, 1]), { stiffness: 120, damping: 24 });
  return (
    <motion.div ref={ref} style={{ scale }} className={`overflow-hidden ${className ?? ""}`}>
      {children}
    </motion.div>
  );
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  // Dim grey to white: the dim state still passes WCAG AA on the dark base.
  const color = useTransform(progress, range, ["#8f8b85", "#fffcf7"]);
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

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

// An endless drift of italic serif phrases that speeds up with scroll velocity and flips with direction.
export function Marquee({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [-1000, 0, 1000], [-5, 0, 5], { clamp: false });
  const direction = useRef(1);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const b = boost.get();
    if (b < 0) direction.current = -1;
    else if (b > 0) direction.current = 1;
    base.set(base.get() - direction.current * (delta / 1000) * (1.2 + Math.abs(b)));
  });

  return (
    <div className="flex w-max">
      <motion.div className="flex" style={{ x }}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {items.map((phrase, i) => (
              <li key={phrase} className="flex items-center whitespace-nowrap">
                <span className={`serif px-6 text-5xl md:px-10 md:text-7xl ${i % 2 ? "italic text-dim" : ""}`}>
                  {phrase}
                </span>
                <span aria-hidden="true" className="serif text-3xl text-vermilion md:text-5xl">
                  ✳
                </span>
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}

// Accessible accordion row: a real button, aria-expanded, and a smooth open/close.
export function FaqItem({ q, a, id, n }: { q: string; a: string; id: string; n: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b hairline">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          onClick={() => setOpen((v) => !v)}
          className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-7 text-left md:grid-cols-[4rem_1fr_auto]"
        >
          <span className="label text-dim">{String(n).padStart(2, "0")}</span>
          <span className="t-sm transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
            {q}
          </span>
          <span aria-hidden="true" className="relative block size-4 self-center">
            <span className="absolute top-1/2 left-0 h-px w-4 bg-text" />
            <motion.span
              animate={{ rotate: open ? 0 : 90 }}
              transition={spring}
              className="absolute top-1/2 left-0 h-px w-4 bg-text"
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease }}
            className="overflow-hidden"
          >
            <motion.p
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="max-w-xl pb-8 pl-[calc(2.5rem+1rem)] leading-relaxed text-soft md:pl-[calc(4rem+1rem)]"
            >
              {a}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
