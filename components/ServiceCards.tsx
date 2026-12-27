import Link from "next/link";
import { askCard } from "@/content/home";
import { services, toneClass } from "@/content/services";
import { site } from "@/content/site";
import { Art } from "./Art";
import { Reveal } from "./Motion";

// All seven services at once, each with a picture of the result, then a card for people who aren't sure.
export function ServiceCards() {
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
      {services.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={(i % 4) * 0.05}>
          <Link
            href={`/services/${s.slug}`}
            className={`group flex h-full flex-col rounded-tile p-5 transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transform-none ${toneClass[s.tone]}`}
          >
            <span className="bubble -ml-1 -rotate-3 shadow-soft">{s.plain}</span>
            <Art name={s.slug} className="my-4 max-sm:mx-auto max-sm:my-2 max-sm:max-w-60" />
            <h3 className="t-sm">{s.name}</h3>
            <p className="mt-2 leading-snug text-soft">{s.oneLiner}</p>
            <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
              {s.chips.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>
          </Link>
        </Reveal>
      ))}
      <Reveal as="li" delay={0.15}>
        <article className="flex h-full flex-col items-start rounded-tile bg-text p-6 text-card">
          <h3 className="t-md">{askCard.title}</h3>
          <p className="mt-4 mb-8 leading-relaxed text-line">{askCard.text}</p>
          <a href={site.links.bookCall} target="_blank" rel="noopener noreferrer" className="pill pill-accent mt-auto w-full">
            {askCard.cta}
          </a>
        </article>
      </Reveal>
    </ul>
  );
}
