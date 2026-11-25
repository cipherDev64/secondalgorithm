import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Clock } from "@/components/Clock";
import { DotField } from "@/components/DotField";
import { HeroTitle } from "@/components/HeroTitle";
import { FaqItem, Magnetic, Marquee, ParallaxImage, Reveal, SplitHeading, WordReveal } from "@/components/Motion";
import { ProcessStack } from "@/components/ProcessStack";
import { ServiceIndex } from "@/components/ServiceIndex";
import { Trailer } from "@/components/Trailer";
import { WorkRail } from "@/components/WorkRail";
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
import { ui } from "@/content/pages";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { work } from "@/content/work";

const pad = (n: number) => String(n).padStart(2, "0");
const roman = ["i", "ii", "iii", "iv"];

function Index({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="index">
      <span>({n})</span>
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero: the tagline over a live dot field that answers the cursor */}
      <section className="relative flex min-h-svh flex-col overflow-hidden">
        <DotField className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_70%_65%_at_50%_55%,black_35%,transparent_100%)]" />

        <div className="frame relative flex flex-1 flex-col justify-between pt-28 pb-24 md:pt-36 md:pb-14">
          <div className="fade-late flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-6">
            <Index n="00">{hero.eyebrow}</Index>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 md:flex-col md:items-end">
              {hero.promises.map((p) => (
                <li key={p} className="label text-soft">
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <HeroTitle text={site.tagline} italic={["notice."]} dimFrom={1} className="t-hero my-14 md:my-10" />

          <div className="grid-12 items-end gap-y-10">
            <p className="fade-late col-span-12 max-w-md text-lg leading-relaxed text-soft md:col-span-5">{site.heroLine}</p>
            <div className="fade-late col-span-12 flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-6 md:col-start-7 md:justify-end">
              <Magnetic>
                <a href={site.links.bookCall} className="pill pill-accent" target="_blank" rel="noopener noreferrer">
                  {hero.primaryCta} <span aria-hidden="true" className="arrow">→</span>
                </a>
              </Magnetic>
              <Link href="#work" className="group inline-flex items-center gap-2 font-medium">
                <span className="u-line">{hero.secondaryCta}</span>
                <span aria-hidden="true" className="arrow inline-block rotate-90">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

      </section>

      {/* Film: opens to full screen as you scroll */}
      <Trailer src={trailer.src} poster={trailer.poster} label={trailer.label} />

      {/* Marquee */}
      <section aria-label="The studio in brief" className="overflow-hidden border-y hairline py-8 md:py-12">
        <Marquee items={marquee} />
      </section>

      {/* Studio */}
      <section id="studio" aria-labelledby="studio-heading" className="frame py-28 md:py-44">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 md:col-span-4">
            <div className="md:sticky md:top-28">
              <h2 id="studio-heading" className="index">
                <span>(02)</span>
                {manifesto.eyebrow}
              </h2>
              <Reveal className="mt-10 hidden md:block">
                <ParallaxImage photo={manifesto.image} className="aspect-[3/4] w-full" sizes="(min-width: 768px) 30vw, 100vw" />
              </Reveal>
            </div>
          </div>
          <div className="col-span-12 md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-6">
            <WordReveal text={manifesto.text} className="t-md" />
            <Reveal className="mt-14 md:hidden">
              <ParallaxImage photo={manifesto.image} className="aspect-[4/3] w-full" sizes="100vw" />
            </Reveal>
            <ul className="mt-20 border-t hairline md:mt-28">
              {pillars.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.08} className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-3 border-b hairline py-8 md:grid-cols-[3rem_14rem_1fr]">
                  <span className="serif text-xl text-dim italic">{roman[i]}</span>
                  <h3 className="t-sm">{p.title}</h3>
                  <p className="col-start-2 leading-relaxed text-soft md:col-start-3">{p.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Work: sideways rail */}
      <WorkRail cases={work} index="(03)" {...sections.work} />

      {/* What you get */}
      <section aria-labelledby="get-heading" className="frame py-28 md:py-44">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 md:col-span-4">
            <Index n="04">{sections.get.eyebrow}</Index>
          </div>
          <SplitHeading id="get-heading" text={sections.get.heading} italic={["keep"]} className="t-lg col-span-12 md:col-span-8" />
        </div>
        <ul className="mt-20 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {whatYouGet.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.09} className="border-t hairline pt-6">
              <span className="label text-vermilion">{pad(i + 1)}</span>
              <h3 className="t-sm mt-10">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-soft">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Services: typographic index with floating previews */}
      <section id="services" aria-labelledby="services-heading" className="frame pb-28 md:pb-44">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 md:col-span-4">
            <Index n="05">{sections.services.eyebrow}</Index>
          </div>
          <SplitHeading
            id="services-heading"
            text={sections.services.heading}
            italic={["one", "team"]}
            className="t-lg col-span-12 md:col-span-8"
          />
        </div>
        <div className="mt-20">
          <ServiceIndex services={services} />
        </div>
        <Reveal className="mt-14 flex flex-col gap-8 rounded-[20px] border hairline p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <h3 className="t-sm">{askCard.title}</h3>
            <p className="mt-2 max-w-lg text-soft">{askCard.text}</p>
          </div>
          <Magnetic>
            <a href={site.links.bookCall} className="pill pill-accent shrink-0" target="_blank" rel="noopener noreferrer">
              {askCard.cta} <span aria-hidden="true" className="arrow">→</span>
            </a>
          </Magnetic>
        </Reveal>
      </section>

      {/* Process: stacking cards */}
      <section id="process" aria-labelledby="process-heading" className="frame pb-20">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 md:col-span-4">
            <Index n="06">{sections.process.eyebrow}</Index>
          </div>
          <SplitHeading id="process-heading" text={sections.process.heading} italic={["surprises"]} className="t-lg col-span-12 md:col-span-8" />
        </div>
        <div className="mt-16">
          <ProcessStack steps={process} />
        </div>
      </section>

      {/* Testimonials: intentionally empty until real quotes are approved */}
      {testimonials.length === 0 && (
        <section aria-labelledby="kind-words" className="frame pb-28">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-y border-dashed hairline py-8">
            <p className="index">
              <span>(—)</span>
              {sections.testimonials.eyebrow}
            </p>
            <h2 id="kind-words" className="serif text-2xl text-dim italic">
              {sections.testimonials.heading}
            </h2>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-heading" className="frame pb-28 md:pb-44">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 md:col-span-4">
            <div className="md:sticky md:top-28">
              <Index n="07">{sections.faq.eyebrow}</Index>
              <SplitHeading id="faq-heading" text={sections.faq.heading} italic={["straight"]} className="t-lg mt-8" />
            </div>
          </div>
          <Reveal className="col-span-12 border-t hairline md:col-span-7 md:col-start-6">
            {faq.map((item, i) => (
              <FaqItem key={item.q} id={`faq-${i}`} n={i + 1} q={item.q} a={item.a} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" aria-labelledby="contact-heading" className="frame flex min-h-svh flex-col justify-center py-28">
        <Index n="08">{contact.eyebrow}</Index>
        <SplitHeading id="contact-heading" text={contact.headline} italic={["stuck."]} className="t-xl mt-10 max-w-6xl" />
        <div className="grid-12 mt-16 items-end gap-y-14 md:mt-24">
          <div className="col-span-12 md:col-span-6">
            <Reveal as="p" className="max-w-md text-lg leading-relaxed text-soft">
              {contact.invitation}
            </Reveal>
            <Reveal delay={0.1} className="mt-10">
              <a href={site.links.email} className="t-sm u-line u-line-static inline-block">
                {site.emailAddress}
              </a>
            </Reveal>
            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 text-sm">
              {[
                ["Response time", site.responseTime],
                ["Location", site.location],
                ["Timezone", site.timezone],
              ].map(([k, v]) => (
                <div key={k} className="border-t hairline pt-4">
                  <dt className="label text-dim">{k}</dt>
                  <dd className="mt-2">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="label mt-6 text-soft">
              {ui.localTime} · <Clock timeZone={site.timezone} className="text-text" />
            </p>
          </div>
          <div className="col-span-12 flex md:col-span-5 md:col-start-8 md:justify-end">
            <Badge href={site.links.bookCall} text={contact.cta} size={200} />
          </div>
        </div>
      </section>
    </>
  );
}
