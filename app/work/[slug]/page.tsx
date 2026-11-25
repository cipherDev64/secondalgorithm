import Link from "next/link";
import { notFound } from "next/navigation";
import { CallBand } from "@/components/CallBand";
import { HeroTitle } from "@/components/HeroTitle";
import { ParallaxImage, Reveal } from "@/components/Motion";
import { casePage, ui } from "@/content/pages";
import { getCase, work } from "@/content/work";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const c = getCase((await params).slug);
  if (!c) return {};
  return pageMeta({ title: c.name, description: c.summary, path: `/work/${c.slug}` });
}

export default async function CasePage({ params }: Props) {
  const c = getCase((await params).slug);
  if (!c) notFound();
  const i = work.findIndex((w) => w.slug === c.slug);
  const next = work[(i + 1) % work.length];

  return (
    <>
      <article>
        <header className="frame pt-32 pb-14 md:pt-44 md:pb-20">
          <Link href="/#work" className="group label inline-flex items-center gap-2 text-soft">
            <span aria-hidden="true" className="arrow">←</span> <span className="u-line">{casePage.back}</span>
          </Link>
          <HeroTitle text={c.name} className="t-hero mt-12" />
          <div className="grid-12 mt-14 gap-y-8 border-t hairline pt-8">
            <dl className="col-span-12 grid grid-cols-2 gap-6 md:col-span-4">
              <div>
                <dt className="label text-dim">{casePage.caseLabel}</dt>
                <dd className="mt-2">{String(i + 1).padStart(2, "0")} / {String(work.length).padStart(2, "0")}</dd>
              </div>
              <div>
                <dt className="label text-dim">{casePage.scopeLabel}</dt>
                <dd className="mt-2">{c.category}</dd>
              </div>
            </dl>
            <Reveal as="p" hero delay={0.15} className="t-sm col-span-12 md:col-span-7 md:col-start-6">
              {c.summary}
            </Reveal>
            {c.link && (
              <p className="col-span-12 md:col-span-7 md:col-start-6">
                <a href={c.link} className="group inline-flex items-center gap-2" target="_blank" rel="noopener noreferrer">
                  <span className="u-line u-line-static">{ui.visit}</span>
                  <span aria-hidden="true" className="arrow arrow-ne">↗</span>
                </a>
              </p>
            )}
          </div>
        </header>

        <Reveal className="frame">
          <ParallaxImage photo={c.cover} priority className="aspect-[4/3] w-full md:aspect-[16/8]" sizes="(min-width: 1440px) 1360px, 100vw" />
        </Reveal>

        <div className="frame grid-12 gap-y-8 py-24 md:py-36">
          <p className="index col-span-12 self-start md:col-span-4">
            <span>(i)</span>
            {casePage.bodyLabel}
          </p>
          <div className="col-span-12 space-y-8 md:col-span-7 md:col-start-6">
            {c.body.map((p, k) => (
              <Reveal as="p" key={p} delay={k * 0.08} className={k === 0 ? "t-sm" : "text-lg leading-relaxed text-soft"}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>

        <div className="frame grid-12 gap-y-6 pb-24 md:pb-36">
          <Reveal className="col-span-12 md:col-span-5">
            <ParallaxImage photo={c.details[0]} className="aspect-[3/4]" sizes="(min-width: 768px) 40vw, 100vw" />
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 md:col-span-6 md:col-start-7 md:mt-40">
            <ParallaxImage photo={c.details[1]} className="aspect-[4/3]" sizes="(min-width: 768px) 48vw, 100vw" />
          </Reveal>
        </div>
      </article>

      <nav aria-labelledby="more-work" className="frame border-t hairline py-20 md:py-28">
        <h2 id="more-work" className="index">
          <span>(→)</span>
          {casePage.more}
        </h2>
        <Link href={`/work/${next.slug}`} data-cursor={ui.cursorView} className="group mt-10 grid items-end gap-8 md:grid-cols-[1fr_22rem]">
          <span className="t-xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
            {next.name} <span aria-hidden="true" className="arrow text-vermilion italic">→</span>
          </span>
          <div className="overflow-hidden rounded-[12px]">
            <div className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
              <ParallaxImage photo={next.cover} amount={6} rounded={false} className="aspect-[16/10]" sizes="352px" />
            </div>
          </div>
        </Link>
      </nav>

      <CallBand />
    </>
  );
}
