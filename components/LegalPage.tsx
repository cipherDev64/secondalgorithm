type Legal = {
  title: string;
  updated: string;
  sections: { heading: string; text: string }[];
};

export function LegalPage({ doc }: { doc: Legal }) {
  return (
    <article className="container-x grid-12 gap-y-10 pt-14 pb-24 md:pt-24 md:pb-36">
      <header className="col-span-12 md:col-span-4">
        <h1 className="display-lg">{doc.title}</h1>
        <p className="label mt-6 text-soft">Last updated · {doc.updated}</p>
      </header>
      <div className="col-span-12 space-y-10 md:col-span-7 md:col-start-6">
        {doc.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-display text-2xl">{s.heading}</h2>
            <p className="mt-3 leading-relaxed text-soft">{s.text}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
