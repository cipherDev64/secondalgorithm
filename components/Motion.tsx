"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.2, 0.7, 0.2, 1] as const;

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
};

// Slow fade-and-rise as an element scrolls into view. `hero` skips the fade so the LCP paints immediately.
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
        initial={{ y: 24 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </Tag>
    );
  }
  return (
    <Tag
      id={id}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </Tag>
  );
}

// A gentle, endless horizontal drift. Two copies of the list make the loop seamless.
export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="flex w-max">
      <motion.div
        className="flex"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 48, ease: "linear", repeat: Infinity }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {items.map((phrase) => (
              <li key={phrase} className="flex items-center whitespace-nowrap font-display text-3xl md:text-5xl">
                <span className="px-6 md:px-10">{phrase}</span>
                <span aria-hidden="true" className="text-2xl text-vermilion md:text-4xl">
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
