import { HStack } from "@astryxdesign/core/Stack";
import { ui } from "@/content/pages";

// Round previous and next buttons with a "1 / 3" count.
export function PrevNext({ index, count, onChange, label }: { index: number; count: number; onChange: (i: number) => void; label: string }) {
  return (
    <HStack gap={2} align="center" className="shrink-0">
      <button type="button" className="round" aria-label={`${ui.previous}: ${label}`} disabled={index === 0} onClick={() => onChange(index - 1)}>
        <span aria-hidden="true">←</span>
      </button>
      <button type="button" className="round" aria-label={`${ui.next}: ${label}`} disabled={index === count - 1} onClick={() => onChange(index + 1)}>
        <span aria-hidden="true">→</span>
      </button>
      <span className="ml-1 text-soft tabular-nums">
        {index + 1} / {count}
      </span>
    </HStack>
  );
}
