// Page-level h1: one block per sentence, words rising in on load (pure CSS, before hydration).
export function HeroTitle({ text, className, id }: { text: string; className?: string; id?: string }) {
  const sentences = text.match(/[^.!?]+[.!?]?/g)?.map((s) => s.trim()) ?? [text];
  let n = 0;
  return (
    <h1 id={id} className={className}>
      {sentences.map((sentence, si) => (
        <span key={sentence} className="block">
          {sentence.split(" ").map((word, k, all) => (
            <span key={k}>
              <span className="rise-mask">
                <span className="rise-word" style={{ "--i": n++ } as React.CSSProperties}>
                  {word}
                </span>
              </span>
              {k < all.length - 1 || si < sentences.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
