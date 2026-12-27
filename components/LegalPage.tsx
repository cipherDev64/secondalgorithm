import type { LegalDoc } from "@/content/legal";
import { legalPage } from "@/content/pages";
import { HeroTitle } from "./HeroTitle";
import { Icon } from "./Icons";
import { Tag } from "./SectionHead";

const pad = (n: number) => String(n).padStart(2, "0");

// Privacy and terms: a short summary first, then the full text beside a contents list.
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <article className="frame pt-28 pb-24 md:pt-40 md:pb-32">
      <header className="max-w-3xl">
        <Tag>
          {legalPage.updated} {doc.updated}
        </Tag>
        <HeroTitle text={doc.title} className="t-xl mt-7" />
        <p className="mt-6 text-lg leading-relaxed text-soft">{doc.intro}</p>
      </header>

      <section aria-labelledby="in-short" className="mt-10 rounded-panel bg-sun p-6 md:mt-14 md:p-10">
        <h2 id="in-short" className="t-md">
          {legalPage.short}
        </h2>
        <ul className="mt-5 grid gap-x-10 gap-y-4 md:grid-cols-2">
          {doc.short.map((s) => (
            <li key={s} className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-text text-card">
                <Icon name="check" className="size-3.5" />
              </span>
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-16">
        <nav aria-labelledby="contents" className="lg:col-span-4">
          <h2 id="contents" className="t-sm">
            {legalPage.contents}
          </h2>
          <ol className="mt-4 lg:sticky lg:top-28">
            {doc.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex min-h-11 items-center py-1 text-soft underline-offset-4 hover:text-text hover:underline lg:min-h-9">
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <ol className="grid gap-12 lg:col-span-8">
          {doc.sections.map((s, i) => (
            <li key={s.id} id={s.id} className="border-t hairline pt-8">
              <h2 className="t-md flex gap-4">
                <span aria-hidden="true" className="text-vermilion-deep">
                  {pad(i + 1)}
                </span>
                {s.heading}
              </h2>
              {s.body.map((block, k) =>
                Array.isArray(block) ? (
                  <ul key={k} className="mt-4 max-w-2xl list-disc space-y-2.5 pl-5 leading-relaxed text-soft marker:text-vermilion">
                    {block.map((item) => (
                      <li key={item} className="pl-1">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p key={k} className="mt-4 max-w-2xl leading-relaxed text-soft">
                    {block}
                  </p>
                ),
              )}
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
