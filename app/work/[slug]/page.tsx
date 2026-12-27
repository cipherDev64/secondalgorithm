import Link from "next/link";
import { notFound } from "next/navigation";
import { CallBand } from "@/components/CallBand";
import { HeroTitle } from "@/components/HeroTitle";
import { PhotoFrame, Reveal } from "@/components/Motion";
import { Tag } from "@/components/SectionHead";
import { casePage, ui } from "@/content/pages";
import { toneClass } from "@/content/services";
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
  const next = work[(work.findIndex((w) => w.slug === c.slug) + 1) % work.length];

  return (
    <>
      <article>
        <header className="frame pt-28 md:pt-40">
          <Link href="/#work" className="mb-6 flex min-h-11 w-fit items-center gap-2 text-soft hover:text-text">
            <span aria-hidden="true">←</span> {casePage.back}
          </Link>
          <Tag>{c.category}</Tag>
          <HeroTitle text={c.name} className="t-hero mt-7" />
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-soft">{c.summary}</p>
          {c.link && (
            <a href={c.link} className="pill pill-ghost mt-8 max-sm:w-full" target="_blank" rel="noopener noreferrer">
              {ui.visit} <span aria-hidden="true">↗</span>
            </a>
          )}
        </header>

        <figure className="frame mt-10 md:mt-14">
          <PhotoFrame photo={c.cover} priority className="aspect-4/3 w-full md:aspect-video md:rounded-panel" sizes="(min-width: 1360px) 1280px, 100vw" />
        </figure>

        <section aria-labelledby="body" className="frame grid gap-6 py-16 md:py-28 lg:grid-cols-12 lg:gap-16">
          <h2 id="body" className="t-lg lg:col-span-5">
            {c.headline}
          </h2>
          <article className="space-y-6 text-lg leading-relaxed text-soft lg:col-span-7">
            {c.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </article>
        </section>

        <ul className={`frame grid gap-4 pb-16 md:gap-6 md:pb-28 ${c.details.length > 1 ? "md:grid-cols-2" : ""}`}>
          {c.details.map((d) => (
            <Reveal as="li" key={d.src}>
              <PhotoFrame photo={d} className={`aspect-4/3 md:rounded-panel ${c.details.length > 1 ? "" : "md:aspect-21/9"}`} sizes={c.details.length > 1 ? "(min-width: 768px) 50vw, 100vw" : "100vw"} />
            </Reveal>
          ))}
        </ul>
      </article>

      <nav aria-label={casePage.more} className="frame">
        <Reveal>
          <Link href={`/work/${next.slug}`} className={`group grid items-center gap-6 rounded-panel p-6 sm:grid-cols-[1fr_18rem] md:p-10 ${toneClass[next.tone]}`}>
            <span>
              <span className="text-soft">{casePage.more}</span>
              <span className="t-lg mt-2 block">
                {next.name} <span aria-hidden="true" className="arrow">→</span>
              </span>
            </span>
            <PhotoFrame photo={next.cover} className="aspect-4/3" sizes="(min-width: 640px) 288px, 100vw" />
          </Link>
        </Reveal>
      </nav>

      <CallBand />
    </>
  );
}
