// A headline whose words rise from a mask on load (see .rise-word in globals.css). Each sentence
// sits on its own line; words listed in `italic` use the serif italic, and sentences from `dimFrom`
// onward are set in the dim grey.
export function HeroTitle({
  text,
  className,
  italic = [],
  dimFrom,
}: {
  text: string;
  className?: string;
  italic?: string[];
  dimFrom?: number;
}) {
  const sentences = text.match(/[^.!?]+[.!?]?/g)?.map((s) => s.trim()) ?? [text];
  let i = 0;
  return (
    <h1 className={className} aria-label={text}>
      {sentences.map((sentence, si) => (
        <span key={si} aria-hidden="true" className={`block ${dimFrom !== undefined && si >= dimFrom ? "text-dim" : ""}`}>
          {sentence.split(" ").map((w) => {
            const n = i++;
            return (
              <span key={n} className="rise-mask">
                <span className={`rise-word ${italic.includes(w) ? "italic" : ""}`} style={{ "--i": n } as React.CSSProperties}>
                  {w}
                  {" "}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
