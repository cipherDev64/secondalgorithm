"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState, type ReactNode } from "react";

// Everything here animates only opacity and transform, so it stays on the compositor and doesn't lag.
const ease = [0.22, 1, 0.36, 1] as const;

// reducedMotion="user" turns transform animations off for people who ask for less motion.
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const tags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  h1: motion.h1,
  h2: motion.h2,
  p: motion.p,
  li: motion.li,
  ul: motion.ul,
};

// Fade-and-rise as an element scrolls into view. `hero` plays on load and skips the fade so the LCP paints at once.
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
        initial={{ y: 18 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease, delay }}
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
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </Tag>
  );
}

// Card that lifts a touch on hover.
export function Lift({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <motion.div className={className} whileHover={{ y: -4 }} transition={{ duration: 0.35, ease }}>
      {children}
    </motion.div>
  );
}

// The trailer card grows from slightly inset to full size as it scrolls up into view.
export function ScaleOnScroll({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.35"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  return (
    <motion.div ref={ref} style={{ scale }} className={className}>
      {children}
    </motion.div>
  );
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  // Soft grey to white: the dim state still passes WCAG AA on the dark base.
  const color = useTransform(progress, range, ["#8f8b85", "#fffcf7"]);
  return <motion.span style={{ color }}>{word} </motion.span>;
}

// Paragraph whose words light up one by one as it scrolls through the viewport.
export function WordReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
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

// A slow, endless horizontal drift. Two copies of the list make the loop seamless.
export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="flex w-max">
      <motion.div
        className="flex"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 50, ease: "linear", repeat: Infinity }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {items.map((phrase) => (
              <li key={phrase} className="flex items-center whitespace-nowrap text-lg font-medium text-soft md:text-xl">
                <span className="px-8 md:px-12">{phrase}</span>
                <span aria-hidden="true" className="size-1.5 rounded-full bg-vermilion" />
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}

// Accessible accordion row: a real button, aria-expanded, and a smooth open/close.
export function FaqItem({ q, a, id }: { q: string; a: string; id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium md:text-xl"
        >
          {q}
          <motion.span
            aria-hidden="true"
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.35, ease }}
            className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-xl leading-none"
          >
            +
          </motion.span>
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
            transition={{ duration: 0.4, ease }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 leading-relaxed text-soft">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
