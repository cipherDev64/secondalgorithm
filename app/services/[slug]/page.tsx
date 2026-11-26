import Link from "next/link";
import { notFound } from "next/navigation";
import { CallBand } from "@/components/CallBand";
import { HeroTitle } from "@/components/HeroTitle";
import { ParallaxImage, Reveal } from "@/components/Motion";
import { servicePage, ui } from "@/content/pages";
import { getService, services } from "@/content/services";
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
  const index = services.findIndex((x) => x.slug === s.slug);
  const next = services[(index + 1) % services.length];
  const n = (k: number) => String(k).padStart(2, "0");

  return (
    <>
      <article>
        <header className="frame pt-32 pb-14 md:pt-44 md:pb-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/#services" className="group label inline-flex items-center gap-2 text-soft">
              <span aria-hidden="true" className="arrow">←</span> <span className="u-line">{servicePage.back}</span>
            </Link>
            <p className="label rounded-full border hairline px-3 py-1.5 text-soft">{s.status}</p>
          </div>
          <p className="index mt-14">
            <span>
              {n(index + 1)}/{n(services.length)}
            </span>
            {servicePage.label}
          </p>
          <HeroTitle text={s.name} em={["&"]} className="t-xl mt-8 max-w-6xl" />
          <Reveal as="p" hero delay={0.15} className="display mt-10 text-2xl font-light tracking-[-0.03em] text-soft md:text-4xl">
            {s.oneLiner}
          </Reveal>
        </header>

        <Reveal hero className="frame">
          <ParallaxImage photo={s.image} priority className="aspect-[4/3] w-full md:aspect-[16/7]" sizes="(min-width: 1440px) 1360px, 100vw" />
        </Reveal>

        <div className="frame grid-12 gap-y-16 py-24 md:py-36">
          <div className="col-span-12 md:col-span-5">
            <p className="index">
              <span>i</span>
              {servicePage.what}
            </p>
            <Reveal as="p" className="t-sm mt-8">
              {s.description}
            </Reveal>
            <p className="index mt-16">
              <span>ii</span>
              {servicePage.tools}
            </p>
            <Reveal as="p" className="mt-6 leading-loose text-soft">
              {s.tools.map((t, k) => (
                <span key={t}>
                  <span className="text-text">{t}</span>
                  {k < s.tools.length - 1 && <span className="px-2 text-dim">/</span>}
                </span>
              ))}
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <p className="index">
              <span>iii</span>
              {servicePage.deliverables}
            </p>
            <ul className="mt-8 border-t hairline">
              {s.deliverables.map((d, k) => (
                <Reveal as="li" key={d} delay={k * 0.06} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 border-b hairline py-6">
                  <span className="label text-vermilion">{n(k + 1)}</span>
                  <span className="text-lg">{d}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <nav aria-label={servicePage.next} className="frame border-t hairline py-20 md:py-28">
        <p className="index">
          <span>→</span>
          {servicePage.next}
        </p>
        <Link href={`/services/${next.slug}`} data-cursor={ui.cursorView} className="group mt-10 grid items-end gap-8 md:grid-cols-[1fr_22rem]">
          <span className="t-lg transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
            {next.name} <span aria-hidden="true" className="arrow text-vermilion">→</span>
          </span>
          <div className="overflow-hidden rounded-[12px]">
            <div className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
              <ParallaxImage photo={next.image} amount={6} rounded={false} className="aspect-[16/10]" sizes="352px" />
            </div>
          </div>
        </Link>
      </nav>

      <CallBand />
    </>
  );
}
