// A labelled stand-in for photography or mock-ups that haven't been supplied yet.
export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`relative flex items-end overflow-hidden rounded-[16px] border border-line bg-surface p-5 ${className}`}
    >
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full text-line" preserveAspectRatio="none">
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1" />
      </svg>
      <span className="label relative rounded-full bg-base px-3 py-1.5 text-soft">Placeholder · {label}</span>
    </div>
  );
}
