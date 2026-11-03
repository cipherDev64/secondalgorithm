import Link from "next/link";
import { notFound } from "next/navigation";
import { CallBand } from "@/components/CallBand";
import { HeroTitle } from "@/components/HeroTitle";
import { ParallaxImage, Reveal } from "@/components/Motion";
import { casePage } from "@/content/pages";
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
  const others = work.filter((w) => w.slug !== c.slug);

  return (
    <>
      <article>
        <header className="container-x pt-16 pb-12 text-center md:pt-24 md:pb-16">
          <Link href="/#work" className="link-soft text-sm font-semibold">
            <span aria-hidden="true">←</span> {casePage.back}
          </Link>
          <Reveal as="p" hero className="eyebrow mt-10 flex justify-center">
            {c.category}
          </Reveal>
          <HeroTitle text={c.name} className="display-xl mt-5" />
          <Reveal as="p" hero delay={0.1} className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-soft md:text-xl">
            {c.summary}
          </Reveal>
          {c.link && (
            <Reveal hero delay={0.18} className="mt-8">
              <a href={c.link} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                {casePage.visit} <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
          )}
        </header>

        <Reveal className="container-x">
          <ParallaxImage photo={c.cover} priority className="aspect-[4/3] w-full md:aspect-[16/9]" sizes="(min-width: 1200px) 1136px, 100vw" />
        </Reveal>

        <div className="container-x grid-12 py-20 md:py-28">
          <h2 className="eyebrow col-span-12 mb-6 self-start md:col-span-4">{casePage.bodyLabel}</h2>
          <div className="col-span-12 space-y-6 text-lg leading-relaxed md:col-span-8">
            {c.body.map((p, i) => (
              <Reveal as="p" key={p} delay={i * 0.08}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>

        <div className="container-x grid gap-4 pb-20 md:grid-cols-2 md:pb-28">
          <Reveal>
            <ParallaxImage photo={c.details[0]} className="aspect-[4/3]" sizes="(min-width: 768px) 560px, 100vw" />
          </Reveal>
          <Reveal delay={0.08}>
            <ParallaxImage photo={c.details[1]} className="aspect-[4/3]" sizes="(min-width: 768px) 560px, 100vw" />
          </Reveal>
        </div>
      </article>

      <nav aria-labelledby="more-work" className="container-x pb-20 md:pb-28">
        <h2 id="more-work" className="eyebrow">
          {casePage.more}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/work/${o.slug}`} className="card group flex items-center justify-between gap-6 p-7">
                <span>
                  <span className="block text-2xl font-medium tracking-tight">{o.name}</span>
                  <span className="mt-1 block text-sm text-soft">{o.category}</span>
                </span>
                <span aria-hidden="true" className="arrow text-xl">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <CallBand />
    </>
  );
}
