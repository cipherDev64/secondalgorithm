"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState } from "react";
import { ui } from "@/content/pages";
import type { WorkCase } from "@/content/work";
import { ease } from "./Motion";

const pad = (n: number) => String(n).padStart(2, "0");

// One name on the wheel. Only transform and opacity change while scrolling, so the GPU does the
// work: a light cut and a heavy cut of the name sit on top of each other and cross-fade as the name
// passes the centre, instead of re-shaping the type every frame.
function WheelName({ c, i, p }: { c: WorkCase; i: number; p: MotionValue<number> }) {
  const d = useTransform(p, (v) => i - v);
  const y = useTransform(d, (v) => `${v * 1.3}em`);
  const rotateX = useTransform(d, (v) => v * -30);
  // Fully heavy near the centre, fully light further out, cross-fading in between.
  const heavy = useTransform(d, [-0.65, -0.22, 0.22, 0.65], [0, 1, 1, 0]);
  const light = useTransform(d, [-0.65, -0.22, 0.22, 0.65], [1, 0, 0, 1]);
  return (
    <motion.div
      style={{ y, rotateX }}
      className="absolute inset-x-0 top-1/2 -mt-[0.5em] origin-left whitespace-nowrap will-change-transform"
    >
      <Link href={`/work/${c.slug}`} data-cursor={ui.cursorView} className="inline-flex items-baseline gap-5">
        <span className="label text-vermilion">{pad(i + 1)}</span>
        <span className="relative">
          <motion.span style={{ opacity: light }} className="font-light text-dim">
            {c.name}
          </motion.span>
          <motion.span
            aria-hidden="true"
            data-glyph={c.name}
            style={{ opacity: heavy }}
            className="absolute top-0 left-0 font-extrabold text-text [font-variation-settings:'wdth'_80]"
          />
        </span>
      </Link>
    </motion.div>
  );
}

// The three cases on a scroll wheel. While the section is pinned, scrolling turns the wheel: the name
// at the centre turns heavy and bright, and its photo wipes in beside it. Phones get plain cards.
export function CaseWheel({
  cases,
  index,
  heading,
  eyebrow,
  link,
}: {
  cases: WorkCase[];
  index: string;
  heading: string;
  eyebrow: string;
  link: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const turn = useTransform(scrollYProgress, [0.06, 0.9], [0, cases.length - 1], { clamp: true });
  const p = useSpring(turn, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, "change", (v) => setActive(Math.min(cases.length - 1, Math.max(0, Math.round(v)))));
  const bar = useTransform(scrollYProgress, [0.06, 0.9], [0, 1]);
  const c = cases[active];

  return (
    <section id="work" ref={ref} aria-labelledby="work-heading" className="relative md:h-[320svh]">
      <div className="md:sticky md:top-0 md:flex md:h-svh md:flex-col md:overflow-hidden">
        <div className="frame pt-24 pb-10 md:grid md:min-h-0 md:flex-1 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:grid-rows-[auto_minmax(0,1fr)] md:gap-x-14 md:pt-32 md:pb-12">
          <div>
            <p className="index">
              <span>{index}</span>
              {eyebrow}
            </p>
            <h2 id="work-heading" className="t-lg mt-6 max-w-2xl">
              {heading.split(" ").map((w, k) => (
                <span key={k} className={w === "finish" ? "em" : undefined}>
                  {w}{" "}
                </span>
              ))}
            </h2>
            <p className="label mt-8 hidden items-center gap-4 text-soft md:flex">
              <span className="text-text">{pad(active + 1)}</span>
              <span className="relative block h-px w-24 overflow-hidden bg-line">
                <motion.span style={{ scaleX: bar }} className="absolute inset-0 origin-left bg-vermilion" />
              </span>
              {pad(cases.length)}
            </p>
          </div>

          {/* Wide screens: the wheel, and the photo it points at */}
          <div className="relative hidden min-h-0 overflow-hidden [perspective:1100px] md:block">
            <div className="display absolute inset-0 text-[clamp(1.6rem,0.5rem+2.7vw,3.5rem)] leading-none tracking-[-0.04em]">
              {cases.map((w, i) => (
                <WheelName key={w.slug} c={w} i={i} p={p} />
              ))}
            </div>
            {/* Static fades at the top and bottom edges (cheaper than masking moving text) */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-base to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-base to-transparent" />
          </div>

          <div className="hidden min-h-0 flex-col justify-center md:col-start-2 md:row-span-2 md:row-start-1 md:flex">
            <Link href={`/work/${c.slug}`} data-cursor={ui.cursorView} tabIndex={-1} aria-hidden="true" className="relative block h-[min(50svh,480px)] w-full overflow-hidden rounded-[18px] bg-card">
              {/* Wipe between photos with two opposing slides (outer frame in, inner photo back), all transforms */}
              {cases.map((w, i) => {
                const pos = i === active ? 0 : i < active ? -1 : 1;
                return (
                  <motion.div
                    key={w.slug}
                    initial={false}
                    animate={{ y: `${pos * 100}%` }}
                    transition={{ duration: 1, ease }}
                    className="absolute inset-0 overflow-hidden will-change-transform"
                  >
                    <motion.div
                      initial={false}
                      animate={{ y: `${pos * -70}%`, scale: pos ? 1.12 : 1 }}
                      transition={{ duration: 1, ease }}
                      className="absolute inset-0 will-change-transform"
                    >
                      <Image src={w.cover.src} alt="" fill sizes="(min-width: 1440px) 620px, 44vw" className="object-cover" />
                    </motion.div>
                  </motion.div>
                );
              })}
            </Link>
            <div className="relative mt-6 min-h-[9rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={c.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease }}
                >
                  <p className="chip">{c.category}</p>
                  <p className="mt-4 max-w-lg leading-relaxed text-soft">{c.summary}</p>
                  <Link href={`/work/${c.slug}`} className="group mt-4 inline-flex items-center gap-2 font-medium">
                    <span className="u-line">
                      {link}
                      <span className="sr-only">: {c.name}</span>
                    </span>
                    <span aria-hidden="true" className="arrow">→</span>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Phones: one card per case */}
          <ul className="mt-12 space-y-14 md:hidden">
            {cases.map((w, i) => (
              <li key={w.slug}>
                <Link href={`/work/${w.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-card">
                    <Image src={w.cover.src} alt={w.cover.alt} fill sizes="100vw" className="object-cover" />
                  </div>
                  <div className="mt-5 flex items-baseline gap-4">
                    <span className="label text-vermilion">{pad(i + 1)}</span>
                    <h3 className="t-md">{w.name}</h3>
                  </div>
                  <p className="mt-3 text-soft">{w.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-medium">
                    <span className="u-line u-line-static">{link}</span>
                    <span aria-hidden="true" className="arrow">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
