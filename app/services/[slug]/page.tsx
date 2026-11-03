import Link from "next/link";
import { Reveal } from "@/components/Motion";
import { notFound } from "next/navigation";
import { CallBand } from "@/components/CallBand";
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
        <header className="container-x pt-14 pb-16 md:pt-24 md:pb-24">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/#services" className="label link-underline text-soft">
              <span aria-hidden="true">←</span> All services
            </Link>
            <p className="label rounded-full border border-line px-3 py-1.5 text-soft">{s.status}</p>
          </div>
          <p className="label mt-12 text-soft">Service {String(index + 1).padStart(2, "0")} / 07</p>
          <Reveal as="h1" hero className="display-lg mt-6 max-w-5xl">{s.name}</Reveal>
          <Reveal as="p" hero delay={0.1} className="mt-8 font-display text-2xl italic md:text-3xl">{s.oneLiner}</Reveal>
        </header>

        <div className="container-x grid-12 gap-y-14 border-t border-line py-20 md:py-28">
          <div className="col-span-12 md:col-span-6">
            <h2 className="label text-soft">What it is</h2>
            <p className="mt-6 text-lg leading-relaxed md:text-xl">{s.description}</p>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <h2 className="label text-soft">What you get</h2>
            <ul className="mt-6 border-t border-text">
              {s.deliverables.map((d) => (
                <li key={d} className="flex gap-4 border-b border-line py-4">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-vermilion" />
                  {d}
                </li>
              ))}
            </ul>
            <h2 className="label mt-14 text-soft">Tools we reach for</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.tools.map((t) => (
                <li key={t} className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <nav aria-label="Next service" className="container-x pb-20">
        <Link href={`/services/${next.slug}`} className="group block rounded-[16px] border border-line p-8 md:p-12">
          <span className="label text-soft">Next service</span>
          <span className="mt-4 flex items-baseline justify-between gap-6">
            <span className="display-md">{next.name}</span>
            <span aria-hidden="true" className="text-2xl transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </span>
        </Link>
      </nav>

      <CallBand />
    </>
  );
}
