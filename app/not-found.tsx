import Link from "next/link";
import { Plug } from "@lucasmarkes/hairline/react";
import { HeroTitle } from "@/components/HeroTitle";
import { notFound as copy } from "@/content/pages";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: copy.title, description: copy.description, path: "/404" });

// The broken link, drawn: a Hairline figure of a plug that reaches for its socket and falls short.
// Its colours come from the site's ramp, and its plates take the page background so they sit flush.
const figureTheme = {
  "--hairline-plate": "var(--base)",
  "--hairline-hi": "var(--text)",
  "--hairline-edge": "var(--text-soft)",
  "--hairline-mid": "#55524d",
  "--hairline-lo": "var(--line)",
} as React.CSSProperties;

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh flex-col justify-center overflow-hidden">
      <div className="frame relative py-36 text-center">
        <Plug aria-label={copy.figure} theme="dark" className="mx-auto w-full max-w-[320px]" style={figureTheme} />
        <p className="index mt-8 justify-center">
          <span>404</span>
          {copy.title}
        </p>
        <HeroTitle text={copy.headline} className="t-xl mx-auto mt-8 max-w-4xl" />
        <p className="mx-auto mt-8 max-w-md text-lg text-soft">{copy.text}</p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <Link href="/" className="pill pill-accent">
            {copy.home}
          </Link>
          <Link href="/#work" className="group inline-flex items-center gap-2">
            <span className="u-line">{copy.work}</span> <span aria-hidden="true" className="arrow">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
