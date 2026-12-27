"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HStack } from "@astryxdesign/core/Stack";
import { sections } from "@/content/home";
import { ui } from "@/content/pages";
import { toneClass } from "@/content/services";
import { work } from "@/content/work";
import { PrevNext } from "./PrevNext";
import { SectionHead } from "./SectionHead";

// The cases in a row you can swipe. The browser does the scrolling and snapping, so it never lags;
// the buttons and the count only follow along.
export function WorkCarousel() {
  const row = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setIndex(Array.from(el.children).indexOf(e.target));
      },
      { root: el, threshold: 0.75 },
    );
    Array.from(el.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const go = (to: number) => {
    const el = row.current;
    const item = el?.children[to] as HTMLElement | undefined;
    const first = el?.children[0] as HTMLElement | undefined;
    if (!el || !item || !first) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: item.offsetLeft - first.offsetLeft, behavior: calm ? "auto" : "smooth" });
    setIndex(to);
  };

  return (
    <section id="work" aria-labelledby="work-heading" className="overflow-hidden py-16 md:py-28">
      <HStack className="frame block!">
        <SectionHead id="work-heading" {...sections.work}>
          <PrevNext index={index} count={work.length} onChange={go} label={sections.work.eyebrow} />
        </SectionHead>
      </HStack>
      <ul ref={row} className="swipe swipe-frame mt-10 gap-4 md:mt-14 md:gap-6">
        {work.map((c, i) => (
          <li key={c.slug} className="w-[86%] sm:w-[70%] lg:w-[52rem]">
            <Link href={`/work/${c.slug}`} className="group block">
              <figure className="relative aspect-4/5 overflow-hidden rounded-tile bg-card-hi sm:aspect-video md:rounded-panel">
                <Image
                  src={c.cover.src}
                  alt={c.cover.alt}
                  fill
                  sizes="(min-width: 1024px) 832px, 86vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-102 motion-reduce:transform-none"
                />
                <figcaption className={`bubble absolute bottom-6 left-5 shadow-lift md:bottom-8 md:left-8 md:text-lg ${i % 2 ? "rotate-3" : "-rotate-3"} ${toneClass[c.tone]}`}>
                  {c.category}
                </figcaption>
              </figure>
              <p className="mt-5 text-soft">{c.name}</p>
              <h3 className="t-md mt-1 max-w-xl">{c.headline}</h3>
              <p className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
                {ui.readCase} <span aria-hidden="true" className="arrow">→</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
