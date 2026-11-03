// The h1, split into words that rise from a mask on load (see .rise-word in globals.css).
export function HeroTitle({ text, className }: { text: string; className?: string }) {
  return (
    <h1 className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true" className="rise-mask">
          <span className="rise-word" style={{ "--i": i } as React.CSSProperties}>
            {w}
            {" "}
          </span>
        </span>
      ))}
    </h1>
  );
}
