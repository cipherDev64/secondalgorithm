"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { processLabels } from "@/content/pages";

type Step = { title: string; text: string; timeline: string };

function Card({ step, i, total, progress }: { step: Step; i: number; total: number; progress: MotionValue<number> }) {
  // Each card swings up from the floor as it arrives, then leans back and darkens as the next ones land on it.
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i - 1) * 0.045]);
  const dim = useTransform(progress, [start, 1], [0, (total - i - 1) * 0.12]);
  const rotateX = useTransform(progress, [(i - 1) / total, start, 1], [i ? -48 : 0, 0, (total - i - 1) * 3]);
  return (
    <li className="sticky h-[78svh]" style={{ top: `calc(10svh + ${i * 28}px)` }}>
      <motion.article
        style={{ scale, rotateX, transformPerspective: 1400 }}
        className="relative flex h-[66svh] origin-top flex-col justify-between overflow-hidden rounded-[20px] border hairline bg-card p-6 md:p-12"
      >
        <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-base" />
        <div className="relative flex items-start justify-between gap-6">
          <span className="label text-soft">
            {processLabels.step} {i + 1} / {total}
          </span>
          <span className="label text-soft">
            {processLabels.timeline} · {step.timeline}
          </span>
        </div>
        <div className="relative grid gap-8 md:grid-cols-[1fr_minmax(0,26rem)] md:items-end">
          <div className="flex items-baseline gap-5 md:gap-8">
            <span aria-hidden="true" className="display text-[clamp(5rem,3rem+9vw,12rem)] leading-[0.8] font-light tracking-[-0.04em] text-dim">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="t-xl">{step.title}</h3>
          </div>
          <p className="text-base leading-relaxed text-soft md:text-lg">{step.text}</p>
        </div>
      </motion.article>
    </li>
  );
}

// Process steps as cards that pin and stack on top of each other while you scroll.
export function ProcessStack({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <ol ref={ref} className="relative">
      {steps.map((s, i) => (
        <Card key={s.title} step={s} i={i} total={steps.length} progress={scrollYProgress} />
      ))}
    </ol>
  );
}
