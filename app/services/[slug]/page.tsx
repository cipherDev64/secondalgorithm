import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/Art";
import { CallBand } from "@/components/CallBand";
import { HeroTitle } from "@/components/HeroTitle";
import { Icon } from "@/components/Icons";
import { Reveal } from "@/components/Motion";
import { Tag } from "@/components/SectionHead";
import { servicePage, ui } from "@/content/pages";
import { getService, services, toneClass } from "@/content/services";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.name, description: `${s.oneLiner} ${s.description}`, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const next = services[(services.findIndex((x) => x.slug === s.slug) + 1) % services.length];

  return (
    <>
      <article>
        <header className="frame grid items-center gap-10 pt-28 md:pt-40 lg:grid-cols-12 lg:gap-16">
          <hgroup className="lg:col-span-7">
            <Link href="/#services" className="mb-6 flex min-h-11 w-fit items-center gap-2 text-soft hover:text-text">
              <span aria-hidden="true">←</span> {servicePage.back}
            </Link>
            <Tag>{s.plain}</Tag>
            <HeroTitle text={s.name} className="t-xl mt-7" />
            <p className="mt-6 text-xl leading-relaxed text-soft">{s.oneLiner}</p>
            <a href={site.links.bookCall} target="_blank" rel="noopener noreferrer" className="pill pill-accent mt-8 max-sm:w-full">
              {ui.bookCall}
            </a>
          </hgroup>
          <figure className={`rounded-panel p-6 sm:p-12 lg:col-span-5 lg:py-20 ${toneClass[s.tone]}`}>
            <Art name={s.slug} className="mx-auto max-w-lg scale-105" />
          </figure>
        </header>

        <section className="frame grid gap-12 py-16 md:py-28 lg:grid-cols-12 lg:gap-16">
          <section aria-labelledby="what" className="lg:col-span-5">
            <h2 id="what" className="t-sm">
              {servicePage.what}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-soft">{s.description}</p>
            <h2 className="t-sm mt-10">{servicePage.tools}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.tools.map((t) => (
                <li key={t} className="chip bg-card text-sm">
                  {t}
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="get" className="rounded-panel bg-card p-6 md:p-10 lg:col-span-7">
            <h2 id="get" className="t-md">
              {servicePage.deliverables}
            </h2>
            <ul className="mt-5">
              {s.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-4 border-b hairline py-5 text-lg last:border-b-0 last:pb-0">
                  <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-text text-card">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </section>
        </section>
      </article>

      <nav aria-label={servicePage.next} className="frame">
        <Reveal>
          <Link href={`/services/${next.slug}`} className={`group grid items-center gap-6 rounded-panel p-6 sm:grid-cols-[1fr_16rem] md:p-10 ${toneClass[next.tone]}`}>
            <span>
              <span className="text-soft">{servicePage.next}</span>
              <span className="t-lg mt-2 block">
                {next.name} <span aria-hidden="true" className="arrow">→</span>
              </span>
            </span>
            <Art name={next.slug} />
          </Link>
        </Reveal>
      </nav>

      <CallBand />
    </>
  );
}
