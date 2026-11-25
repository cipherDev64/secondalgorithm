"use client";

import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ui } from "@/content/pages";
import type { WorkCase } from "@/content/work";
import { ParallaxImage, SplitHeading } from "./Motion";

type Props = { cases: WorkCase[]; eyebrow: string; heading: string; link: string; index: string };

function CaseCard({ c, i, link }: { c: WorkCase; i: number; link: string }) {
  return (
    <article className="group relative w-full shrink-0 md:w-[62vw] lg:w-[54vw]">
      <Link href={`/work/${c.slug}`} data-cursor={ui.cursorView} className="block overflow-hidden rounded-[16px]">
        <div className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
          <ParallaxImage photo={c.cover} amount={6} className="aspect-[4/3] md:aspect-[16/10]" sizes="(min-width: 768px) 62vw, 100vw" />
        </div>
      </Link>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div className="flex items-baseline gap-4">
          <span className="label text-dim">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="t-md">
            <Link href={`/work/${c.slug}`} className="u-line">
              {c.name}
            </Link>
          </h3>
        </div>
        <p className="label mt-3 shrink-0 text-soft">{c.category}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 pl-[calc(0.68rem*2+1rem)] text-sm">
        <Link href={`/work/${c.slug}`} className="link-soft group/l inline-flex items-center gap-2">
          {link}
          <span className="sr-only">: {c.name}</span> <span aria-hidden="true" className="arrow">→</span>
        </Link>
        {c.link && (
          <a href={c.link} target="_blank" rel="noopener noreferrer" className="link-soft inline-flex items-center gap-2">
            {ui.visit}
            <span className="sr-only"> for {c.name}</span> <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

// Work as a pinned, sideways-scrolling rail on wide screens: the page holds still while the cases
// slide past. On phones it falls back to a simple vertical stack.
export function WorkRail({ cases, eyebrow, heading, link, index }: Props) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const measure = () => {
      setWide(mq.matches);
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.0005 });
  const x = useTransform(smooth, (v) => -v * distance);
  const bar = useTransform(smooth, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="work"
      ref={section}
      aria-labelledby="work-heading"
      style={wide ? { height: `calc(100svh + ${distance}px)` } : undefined}
      className="relative py-28 md:py-0"
    >
      <div className="md:sticky md:top-0 md:flex md:h-svh md:flex-col md:justify-center md:overflow-hidden">
        <motion.div
          ref={track}
          style={{ x: wide ? x : 0 }}
          className="frame flex flex-col gap-16 md:w-max md:max-w-none md:flex-row md:items-end md:gap-10 md:!px-10"
        >
          <div className="flex w-full shrink-0 flex-col justify-between self-stretch md:w-[34vw] md:pr-10">
            <p className="index">
              <span>{index}</span>
              {eyebrow}
            </p>
            <SplitHeading id="work-heading" text={heading} italic={["finish"]} className="t-lg mt-8 md:mt-0" />
          </div>
          {cases.map((c, i) => (
            <CaseCard key={c.slug} c={c} i={i} link={link} />
          ))}
        </motion.div>
        <div className="frame mt-12 hidden items-center gap-6 md:flex">
          <span className="label text-dim">{ui.dragHint}</span>
          <div className="relative h-px flex-1 bg-line">
            <motion.div style={{ width: bar }} className="absolute inset-y-0 left-0 bg-vermilion" />
          </div>
          <span className="label text-dim">{String(cases.length).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
