import Link from "next/link";
import { DotField } from "@/components/DotField";
import { notFound as copy } from "@/content/pages";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: copy.title, description: copy.description, path: "/404" });

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh flex-col justify-center overflow-hidden">
      <DotField className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black_30%,transparent_100%)]" />
      <div className="frame relative py-36 text-center">
        <p className="index justify-center">
          <span>(404)</span>
          {copy.title}
        </p>
        <h1 className="t-xl mx-auto mt-10 max-w-4xl">
          {copy.headline.replace(/ path\.$/, "")} <span className="text-vermilion italic">path.</span>
        </h1>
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
