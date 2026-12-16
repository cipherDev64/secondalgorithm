import { useId } from "react";
import { ui } from "@/content/pages";

// A circular call-to-action: the label runs round the rim and the arrow in the middle tilts on hover.
// The ring holds still; only the arrow answers the pointer.
export function Badge({ href, text, size = 176 }: { href: string; text: string; size?: number }) {
  const ring = `${text} · ${text} · ${text} · `;
  const pathId = `ring-${useId().replace(/:/g, "")}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor={ui.cursorBook}
      className="group relative grid place-items-center rounded-full bg-vermilion text-ink"
      style={{ width: size, height: size }}
    >
      <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute inset-0 size-full">
        <defs>
          <path id={pathId} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current" style={{ fontSize: 15, fontWeight: 500 }}>
          {/* textLength is the ring's circumference (2π × 78), so the label closes the circle exactly. */}
          <textPath href={`#${pathId}`} textLength={490} lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </svg>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className="display text-5xl font-light leading-none transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45"
      >
        →
      </span>
    </a>
  );
}
