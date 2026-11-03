import Link from "next/link";
import { notFound } from "next/navigation";
import { CallBand } from "@/components/CallBand";
import { Icon } from "@/components/Icons";
import { HeroTitle } from "@/components/HeroTitle";
import { ParallaxImage, Reveal } from "@/components/Motion";
import { servicePage } from "@/content/pages";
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

  return (
    <>
      <article>
        <header className="container-x pt-16 pb-16 text-center md:pt-24 md:pb-24">
          <Link href="/#services" className="link-soft text-sm font-semibold">
            <span aria-hidden="true">←</span> {servicePage.back}
          </Link>
          <Reveal hero className="mx-auto mt-10 flex size-14 items-center justify-center rounded-full border border-line">
            <Icon name={s.icon} className="size-6" />
          </Reveal>
          <HeroTitle text={s.name} className="display-lg mx-auto mt-8 max-w-4xl" />
          <Reveal as="p" hero delay={0.1} className="mt-5 text-xl text-soft md:text-2xl">
            {s.oneLiner}
          </Reveal>
          <Reveal as="p" hero delay={0.16} className="label mt-8 inline-block rounded-full border border-line px-3 py-1.5 text-soft">
            {s.status}
          </Reveal>
        </header>

        <Reveal className="container-x pb-4">
          <ParallaxImage photo={s.image} priority className="aspect-[4/3] w-full md:aspect-[21/9]" sizes="(min-width: 1200px) 1136px, 100vw" />
        </Reveal>

        <div className="container-x grid gap-4 pb-20 md:grid-cols-2 md:pb-28">
          <Reveal className="card p-7 md:p-10">
            <h2 className="eyebrow">{servicePage.what}</h2>
            <p className="mt-6 text-lg leading-relaxed">{s.description}</p>
            <h2 className="eyebrow mt-12">{servicePage.tools}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.tools.map((t) => (
                <li key={t} className="rounded-full border border-line bg-card-hi px-4 py-2 text-sm font-medium">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="card p-7 md:p-10">
            <h2 className="eyebrow">{servicePage.deliverables}</h2>
            <ul className="mt-6">
              {s.deliverables.map((d) => (
                <li key={d} className="flex gap-3 border-b border-line py-4 last:border-0">
                  <Icon name="check" className="mt-0.5 size-5 shrink-0 text-vermilion" />
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </article>

      <nav aria-label={servicePage.next} className="container-x pb-20">
        <Link href={`/services/${next.slug}`} className="card group block p-7 md:p-10">
          <span className="eyebrow">{servicePage.next}</span>
          <span className="mt-4 flex items-center justify-between gap-6">
            <span className="display-md">{next.name}</span>
            <span aria-hidden="true" className="arrow text-2xl">
              →
            </span>
          </span>
        </Link>
      </nav>

      <CallBand />
    </>
  );
}
