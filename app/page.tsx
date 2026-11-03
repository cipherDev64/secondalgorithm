import Link from "next/link";
import { Icon, type IconName } from "@/components/Icons";
import { HeroTitle } from "@/components/HeroTitle";
import {
  FaqItem,
  Lift,
  Magnetic,
  Marquee,
  ParallaxImage,
  Reveal,
  ScaleOnScroll,
  SplitHeading,
  WordReveal,
} from "@/components/Motion";
import { Trailer } from "@/components/Trailer";
import {
  askCard,
  contact,
  faq,
  hero,
  manifesto,
  marquee,
  pillars,
  process,
  sections,
  testimonials,
  trailer,
  whatYouGet,
} from "@/content/home";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { work } from "@/content/work";

const pad = (n: number) => String(n).padStart(2, "0");
const getIcons: IconName[] = ["code", "palette", "link", "book"];
const linkedCase = work.find((w) => w.link);

function SectionHead({ eyebrow, heading, id }: { eyebrow: string; heading: string; id: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Reveal as="p" className="eyebrow">
        {eyebrow}
      </Reveal>
      <SplitHeading id={id} text={heading} className="display-lg mt-5" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="container-x pt-20 pb-14 text-center md:pt-28 md:pb-20">
        <Reveal as="p" hero className="eyebrow">
          {hero.eyebrow}
        </Reveal>
        <HeroTitle text={site.tagline} className="display-xl mx-auto mt-6 max-w-4xl" />
        <Reveal as="p" hero delay={0.1} className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-soft">
          {site.heroLine}
        </Reveal>
        <Reveal hero delay={0.18} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <a href={site.links.bookCall} className="btn btn-accent" target="_blank" rel="noopener noreferrer">
              {hero.primaryCta} <span aria-hidden="true" className="arrow">→</span>
            </a>
          </Magnetic>
          <Magnetic>
            <Link href="#work" className="btn btn-ghost">
              {hero.secondaryCta}
            </Link>
          </Magnetic>
        </Reveal>
        <Reveal as="ul" hero delay={0.26} className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm text-soft">
          {hero.promises.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <Icon name="check" className="size-4 text-vermilion" />
              {p}
            </li>
          ))}
        </Reveal>
      </section>

      {/* Trailer */}
      <section aria-label={trailer.label} className="container-x pb-20 md:pb-28">
        <ScaleOnScroll>
          <Trailer src={trailer.src} poster={trailer.poster} label={trailer.label} />
        </ScaleOnScroll>
      </section>

      {/* Marquee */}
      <section aria-label="The studio in brief" className="overflow-hidden border-y border-line py-5">
        <Marquee items={marquee} />
      </section>

      {/* Studio */}
      <section id="studio" aria-labelledby="studio-heading" className="container-x py-24 text-center md:py-36">
        <Reveal as="h2" id="studio-heading" className="eyebrow">
          {manifesto.eyebrow}
        </Reveal>
        <WordReveal text={manifesto.text} className="display-md mx-auto mt-8 max-w-4xl" />
        <Reveal className="mt-20 md:mt-28">
          <ParallaxImage photo={manifesto.image} className="aspect-[4/3] w-full md:aspect-[21/9]" sizes="(min-width: 1200px) 1136px, 100vw" />
        </Reveal>
        <ul className="mt-4 grid gap-4 text-left md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.1} className="card p-7">
              <p className="label text-soft">{pad(i + 1)}</p>
              <h3 className="mt-10 text-2xl font-medium tracking-tight">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-soft">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Work */}
      <section id="work" aria-labelledby="work-heading" className="container-x pb-24 md:pb-36">
        <SectionHead id="work-heading" {...sections.work} />
        <div className="mt-14 space-y-4 md:mt-20">
          {work.map((w) => (
            <Reveal as="article" key={w.slug}>
              <Link href={`/work/${w.slug}`} className="group relative block overflow-hidden rounded-[16px]">
                <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                  <ParallaxImage photo={w.cover} className="aspect-[4/3] w-full md:aspect-[21/9]" sizes="(min-width: 1200px) 1136px, 100vw" />
                </div>
                <div className="absolute right-3 bottom-3 left-3 flex transition-transform duration-500 ease-out group-hover:-translate-y-1 flex-wrap items-center justify-between gap-2 rounded-[12px] border border-line bg-base/85 px-5 py-4 backdrop-blur-md md:right-5 md:bottom-5 md:left-5">
                  <h3 className="text-xl font-medium tracking-tight">{w.name}</h3>
                  <p className="flex items-center gap-3 text-sm text-soft">
                    {w.category}
                    <span aria-hidden="true" className="arrow text-text">
                      →
                    </span>
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        {linkedCase && (
          <Reveal as="p" className="mt-8 text-center text-sm">
            <a href={linkedCase.link} className="link-soft underline underline-offset-4" target="_blank" rel="noopener noreferrer">
              Visit {linkedCase.name} <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        )}
      </section>

      {/* What you get */}
      <section aria-labelledby="get-heading" className="container-x pb-24 md:pb-36">
        <SectionHead id="get-heading" {...sections.get} />
        <ul className="mt-14 grid gap-x-10 gap-y-14 text-center sm:grid-cols-2 md:mt-20">
          {whatYouGet.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 2) * 0.1} className="mx-auto max-w-sm">
              <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-line">
                <Icon name={getIcons[i]} className="size-5" />
              </span>
              <h3 className="mt-6 text-xl font-medium tracking-tight">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-soft">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section id="services" aria-labelledby="services-heading" className="container-x pb-24 md:pb-36">
        <SectionHead id="services-heading" {...sections.services} />
        <ul className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 2) * 0.08}>
              <Lift className="h-full">
                <Link href={`/services/${s.slug}`} className="card group flex h-full flex-col p-3">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[12px]">
                    <div className="h-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                      <ParallaxImage photo={s.image} amount={6} className="h-full !rounded-[12px]" sizes="(min-width: 768px) 560px, 100vw" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-4 pt-6 md:p-5 md:pt-7">
                    <span className="flex items-center justify-between">
                      <Icon name={s.icon} className="size-6" />
                      <span className="label text-soft">{pad(i + 1)}</span>
                    </span>
                    <span className="mt-8 text-xl font-medium tracking-tight md:text-2xl">{s.name}</span>
                    <span className="mt-2 text-soft">{s.oneLiner}</span>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                      Learn more <span aria-hidden="true" className="arrow">→</span>
                    </span>
                  </div>
                </Link>
              </Lift>
            </Reveal>
          ))}
          <Reveal as="li" delay={0.08}>
            <div className="flex h-full flex-col justify-between rounded-[16px] bg-vermilion p-7 text-on-accent md:p-8">
              <div>
                <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{askCard.title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed">{askCard.text}</p>
              </div>
              <a
                href={site.links.bookCall}
                className="btn mt-10 w-full bg-[#111111] text-[#FFFCF7] hover:bg-[#2a2a2a]"
                target="_blank"
                rel="noopener noreferrer"
              >
                {askCard.cta} <span aria-hidden="true" className="arrow">→</span>
              </a>
            </div>
          </Reveal>
        </ul>
      </section>

      {/* Process */}
      <section id="process" aria-labelledby="process-heading" className="container-x pb-24 md:pb-36">
        <SectionHead id="process-heading" {...sections.process} />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {process.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.08} className="card flex flex-col p-7">
              <span className="flex size-10 items-center justify-center rounded-full bg-card-hi text-sm font-semibold">
                {i + 1}
              </span>
              <h3 className="mt-10 text-2xl font-medium tracking-tight">{step.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-soft">{step.text}</p>
              <p className="label mt-8 text-soft">Timeline · {step.timeline}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Testimonials: intentionally empty until real quotes are approved */}
      {testimonials.length === 0 && (
        <section aria-labelledby="kind-words" className="container-x pb-24 md:pb-36">
          <Reveal className="rounded-[16px] border border-dashed border-line px-6 py-14 text-center">
            <p className="eyebrow">{sections.testimonials.eyebrow}</p>
            <h2 id="kind-words" className="mt-4 text-lg font-medium text-soft">
              {sections.testimonials.heading}
            </h2>
          </Reveal>
        </section>
      )}

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-heading" className="container-x pb-24 md:pb-36">
        <SectionHead id="faq-heading" {...sections.faq} />
        <Reveal className="mx-auto mt-12 max-w-3xl border-t border-line md:mt-16">
          {faq.map((item, i) => (
            <FaqItem key={item.q} id={`faq-${i}`} q={item.q} a={item.a} />
          ))}
        </Reveal>
      </section>

      {/* Contact */}
      <section id="contact" aria-labelledby="contact-heading" className="container-x pb-20 md:pb-28">
        <Reveal className="card relative overflow-hidden px-6 py-20 text-center md:py-28">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(50%_70%_at_50%_0%,rgba(255,90,54,0.18),transparent_70%)]"
          />
          <div className="relative">
            <p className="eyebrow">{contact.eyebrow}</p>
            <h2 id="contact-heading" className="display-lg mx-auto mt-5 max-w-2xl">
              {contact.headline}
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-soft">{contact.invitation}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
              <Magnetic>
                <a href={site.links.bookCall} className="btn btn-accent" target="_blank" rel="noopener noreferrer">
                  {contact.cta} <span aria-hidden="true" className="arrow">→</span>
                </a>
              </Magnetic>
              <a href={site.links.email} className="link-soft font-semibold">
                {site.emailAddress}
              </a>
            </div>
            <dl className="mx-auto mt-14 grid max-w-2xl gap-6 text-sm sm:grid-cols-3">
              {[
                ["Response time", site.responseTime],
                ["Location", site.location],
                ["Timezone", site.timezone],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="label text-soft">{k}</dt>
                  <dd className="mt-2 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>
    </>
  );
}
