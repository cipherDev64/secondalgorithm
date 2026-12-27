import Link from "next/link";
import { Plug } from "@lucasmarkes/hairline/react";
import { HeroTitle } from "@/components/HeroTitle";
import { notFound as copy } from "@/content/pages";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: copy.title, description: copy.description, path: "/404" });

// The broken link, drawn: a Hairline figure of a plug that reaches for its socket and falls short.
// Its colours come from the site's own tokens.
const figureTheme = {
  "--hairline-plate": "var(--color-sky)",
  "--hairline-hi": "var(--color-text)",
  "--hairline-edge": "var(--color-text)",
  "--hairline-mid": "var(--color-soft)",
  "--hairline-lo": "var(--color-dim)",
} as React.CSSProperties;

export default function NotFound() {
  return (
    <section className="frame flex min-h-svh flex-col items-center justify-center pt-28 pb-20 text-center">
      <figure className="w-full max-w-md rounded-panel bg-sky px-10 py-6">
        <Plug aria-label={copy.figure} theme="light" className="mx-auto w-full max-w-64" style={figureTheme} />
      </figure>
      <HeroTitle text={copy.headline} className="t-xl mx-auto mt-10 max-w-3xl" />
      <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-soft">{copy.text}</p>
      <ul className="mt-8 flex w-full flex-col justify-center gap-3 sm:flex-row">
        <li>
          <Link href="/" className="pill pill-accent w-full">
            {copy.home}
          </Link>
        </li>
        <li>
          <Link href="/#work" className="pill pill-ghost w-full">
            {copy.work}
          </Link>
        </li>
      </ul>
    </section>
  );
}
