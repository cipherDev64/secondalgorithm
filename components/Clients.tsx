"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { HStack } from "@astryxdesign/core/Stack";
import { clients, sections } from "@/content/home";
import { ui } from "@/content/pages";
import { ease } from "./Motion";
import { PrevNext } from "./PrevNext";
import { SectionHead } from "./SectionHead";

// One client at a time: a photo of the kind of place they run, and what we did for them in our words.
// Every story stays in the same grid cell, so the section never changes height.
export function Clients() {
  const [index, setIndex] = useState(0);
  const now = clients[index];

  return (
    <section id="clients" aria-labelledby="clients-heading" className="bg-card py-16 md:py-28">
      <HStack className="frame block!">
        <SectionHead id="clients-heading" {...sections.clients} />
        <article className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:gap-16">
          <figure className="relative aspect-4/3 overflow-hidden rounded-tile bg-card-hi md:rounded-panel lg:col-span-5 lg:aspect-4/5">
            <AnimatePresence initial={false}>
              <motion.span
                key={now.slug}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease }}
              >
                <Image src={now.photo.src} alt={now.photo.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </motion.span>
            </AnimatePresence>
          </figure>
          <section aria-label={sections.clients.eyebrow} className="flex flex-col justify-between gap-8 lg:col-span-7 lg:py-4">
            <ul aria-live="polite" className="grid">
              {clients.map((c, i) => (
                <li
                  key={c.slug}
                  inert={i !== index}
                  className={`col-start-1 row-start-1 transition-opacity duration-300 ${i === index ? "" : "invisible opacity-0"}`}
                >
                  <h3 className="t-sm">{c.name}</h3>
                  <p className="mt-1 text-soft">{c.kind}</p>
                  <p className="t-md mt-6 max-w-3xl md:text-4xl xl:text-5xl">{c.statement}</p>
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {c.made.map((m, k) => (
                      <li key={m} className={`chip text-sm ${["bg-sun", "bg-sky", "bg-rose", "bg-mint"][k % 4]}`}>
                        {m}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/work/${c.slug}`} className="group mt-6 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
                    {ui.readCase}
                    <span className="sr-only">: {c.name}</span>
                    <span aria-hidden="true" className="arrow">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <HStack className="border-t hairline pt-6">
              <PrevNext index={index} count={clients.length} onChange={setIndex} label={sections.clients.eyebrow} />
            </HStack>
          </section>
        </article>
      </HStack>
    </section>
  );
}
