type Legal = {
  title: string;
  updated: string;
  sections: { heading: string; text: string }[];
};

export function LegalPage({ doc }: { doc: Legal }) {
  return (
    <article className="container-x pt-16 pb-24 md:pt-24 md:pb-32">
      <header className="text-center">
        <h1 className="display-lg">{doc.title}</h1>
        <p className="label mt-5 text-soft">Last updated · {doc.updated}</p>
      </header>
      <div className="card mx-auto mt-14 max-w-3xl space-y-10 p-7 md:p-12">
        {doc.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-xl font-medium tracking-tight">{s.heading}</h2>
            <p className="mt-3 leading-relaxed text-soft">{s.text}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
