"use client";

import { useEffect, useRef, useState } from "react";
import { processSteps, sections } from "@/content/home";
import { processLabels } from "@/content/pages";
import { Art } from "./Art";
import { Icon } from "./Icons";
import { Reveal } from "./Motion";
import { SectionHead } from "./SectionHead";

const tones = ["bg-sun", "bg-sky", "bg-rose", "bg-mint"];

function Bars({ active }: { active: number }) {
  return (
    <span aria-hidden="true" className="absolute inset-x-6 top-6 z-10 grid grid-cols-4 gap-1.5">
      {processSteps.map((s, i) => (
        <span key={s.title} className={`h-1 rounded-full transition-colors duration-300 ${i <= active ? "bg-text" : "bg-card/80"}`} />
      ))}
    </span>
  );
}

// Steps scroll on the left while one picture stays put on the right and changes with them. On phones
// and tablets each step carries its own picture instead.
export function ProcessSteps() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(items.indexOf(e.target));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="process" aria-labelledby="process-heading" className="frame py-16 md:py-28">
      <SectionHead id="process-heading" {...sections.process} />
      <article className="mt-10 grid gap-x-16 md:mt-14 lg:grid-cols-2">
        <ol ref={list} className="grid gap-14 lg:gap-0">
          {processSteps.map((step, i) => (
            <li key={step.title} className="lg:flex lg:min-h-[72svh] lg:flex-col lg:justify-center">
              <figure className={`relative mb-7 rounded-tile px-6 pt-12 pb-6 sm:px-16 lg:hidden ${tones[i]}`}>
                <Bars active={i} />
                <Art name={step.art} className="mx-auto max-w-md" />
              </figure>
              <Reveal>
                <p className="flex items-center gap-4">
                  <span className="font-display text-lg font-bold text-soft">
                    <span className="sr-only">{processLabels.step} </span>0{i + 1}
                  </span>
                  <span className={`bubble ${tones[i]}`}>{step.tag}</span>
                </p>
                <h3 className="t-xl mt-5">{step.title}</h3>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-soft">{step.text}</p>
                <ul className="mt-6 max-w-lg">
                  {step.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 border-t hairline py-3.5 font-medium">
                      <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-text text-card">
                        <Icon name="check" className="size-3.5" />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
        <aside aria-hidden="true" className="hidden lg:block">
          <figure
            className={`sticky top-28 grid h-[calc(100svh-9rem)] max-h-[44rem] place-items-center overflow-hidden rounded-panel transition-colors duration-500 ${tones[active]}`}
          >
            <Bars active={active} />
            {processSteps.map((step, i) => (
              <Art
                key={step.title}
                name={step.art}
                className={`col-start-1 row-start-1 max-w-xl px-10 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${i === active ? "" : "translate-y-4 opacity-0"}`}
              />
            ))}
          </figure>
        </aside>
      </article>
    </section>
  );
}
