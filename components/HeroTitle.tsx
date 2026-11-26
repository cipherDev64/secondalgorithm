import { FlexText } from "./FlexText";

// Page-level h1: words rise on load, letters swell under the cursor, and `em` words are set heavy.
export function HeroTitle({
  text,
  className,
  em = [],
  dimFrom,
}: {
  text: string;
  className?: string;
  em?: string[];
  dimFrom?: number;
}) {
  return <FlexText text={text} className={className} em={em} dimFrom={dimFrom} />;
}
