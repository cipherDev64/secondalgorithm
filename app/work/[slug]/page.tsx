import Link from "next/link";
import { Reveal } from "@/components/Motion";
import { notFound } from "next/navigation";
import { CallBand } from "@/components/CallBand";
import { Placeholder } from "@/components/Placeholder";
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
        <header className="container-x pt-14 pb-12 md:pt-24 md:pb-16">
          <Link href="/#work" className="label link-underline text-soft">
            <span aria-hidden="true">←</span> All work
          </Link>
          <div className="grid-12 mt-10 gap-y-8">
            <p className="label col-span-12 text-soft">{c.category}</p>
            <Reveal as="h1" hero className="display-xl col-span-12">{c.name}</Reveal>
            <Reveal as="p" hero delay={0.1} className="col-span-12 text-xl leading-relaxed md:col-span-7 md:col-start-6 md:text-2xl">
              {c.summary}
            </Reveal>
            {c.link && (
              <p className="col-span-12 md:col-span-7 md:col-start-6">
                <a href={c.link} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                  Visit {c.link.replace("https://", "")} <span aria-hidden="true">↗</span>
                </a>
              </p>
            )}
          </div>
        </header>

        <Reveal as="div" className="container-x">
          <Placeholder label={c.imageLabel} className="aspect-[16/9] w-full" />
        </Reveal>

        <div className="container-x grid-12 py-20 md:py-28">
          <h2 className="label col-span-12 mb-6 text-soft md:col-span-3">The work</h2>
          <div className="col-span-12 space-y-6 text-lg leading-relaxed md:col-span-7 md:col-start-6">
            {c.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="container-x grid-12 gap-y-6 pb-20 md:pb-28">
          <Placeholder label={`${c.name} detail one`} className="col-span-12 aspect-[4/3] md:col-span-5" />
          <Placeholder label={`${c.name} detail two`} className="col-span-12 aspect-[4/3] md:col-span-7" />
        </div>
      </article>

      <nav aria-labelledby="more-work" className="container-x border-t border-line py-16 md:py-24">
        <h2 id="more-work" className="label text-soft">
          More work
        </h2>
        <ul className="mt-6">
          {others.map((o) => (
            <li key={o.slug} className="border-b border-line">
              <Link href={`/work/${o.slug}`} className="group flex items-baseline justify-between gap-6 py-6">
                <span className="font-display text-3xl md:text-5xl">{o.name}</span>
                <span aria-hidden="true" className="text-xl transition-transform duration-500 group-hover:translate-x-1">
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
