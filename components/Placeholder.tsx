// A labelled stand-in for photography or mock-ups that haven't been supplied yet.
export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`relative flex items-center justify-center overflow-hidden rounded-[16px] border border-line bg-card ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_20%,rgba(255,90,54,0.16),transparent_70%)]"
      />
      <span className="label relative rounded-full border border-line bg-base/70 px-3 py-1.5 text-soft">
        Placeholder · {label}
      </span>
    </div>
  );
}
