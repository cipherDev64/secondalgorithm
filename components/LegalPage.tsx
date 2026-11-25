import { HeroTitle } from "./HeroTitle";
import { Reveal } from "./Motion";

type Legal = {
  title: string;
  updated: string;
  sections: { heading: string; text: string }[];
};

export function LegalPage({ doc }: { doc: Legal }) {
  return (
    <article className="frame pt-36 pb-28 md:pt-48 md:pb-40">
      <div className="grid-12 gap-y-14">
        <header className="col-span-12 md:col-span-5">
          <HeroTitle text={doc.title} className="t-xl" />
          <p className="label mt-8 text-dim">Last updated · {doc.updated}</p>
        </header>
        <div className="col-span-12 border-t hairline md:col-span-6 md:col-start-7">
          {doc.sections.map((s, i) => (
            <Reveal as="section" key={s.heading} delay={i * 0.06} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b hairline py-8">
              <span className="label pt-2 text-dim">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="t-sm">{s.heading}</h2>
                <p className="mt-3 leading-relaxed text-soft">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </article>
  );
}
