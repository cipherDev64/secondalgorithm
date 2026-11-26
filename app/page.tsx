import Link from "next/link";
import { Badge } from "@/components/Badge";
import { CaseWheel } from "@/components/CaseWheel";
import { Clock } from "@/components/Clock";
import { FlexText } from "@/components/FlexText";
import { HeroPhotos, PrintFan, type Snap } from "@/components/HeroPhotos";
import { Icon } from "@/components/Icons";
import { FaqItem, Magnetic, ParallaxImage, Reveal, SplitHeading, WordReveal } from "@/components/Motion";
import { ProcessStack } from "@/components/ProcessStack";
import { Scribble } from "@/components/Scribble";
import { ServiceOrbit } from "@/components/ServiceOrbit";
import { Spot } from "@/components/Spot";
import { Trailer } from "@/components/Trailer";
import { WordSearch } from "@/components/WordSearch";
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
const roman = ["I.", "II.", "III.", "IV."];

function Index({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="index">
      <span>{n}</span>
      {children}
    </p>
  );
}

// Prints for the hero: the three cases plus the studio.
const snaps: Snap[] = [
  ...work.map((w) => ({ photo: w.cover, caption: w.name, tag: w.category })),
  { photo: manifesto.image, caption: site.name, tag: site.location.split(",")[0] },
];

export default function Home() {
  return (
    <>
      {/* Hero: the tagline in a variable grotesque that answers the cursor, prints scattered around it */}
      <section id="top" className="relative flex min-h-svh flex-col justify-start overflow-hidden pt-28 pb-28 md:justify-center md:pt-40 md:pb-20">
        <div aria-hidden="true" className="blueprint absolute inset-0" />
        <HeroPhotos snaps={snaps} />

        <div className="frame relative z-10 flex flex-col items-center text-center">
          <p className="fade-late chip">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-vermilion opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-vermilion" />
            </span>
            {hero.eyebrow}
          </p>

          <FlexText text={site.tagline} em={["notice."]} dimFrom={1} className="t-hero mt-8 md:mt-10" />

          <p className="lift-late mt-8 max-w-xl text-lg leading-relaxed text-soft md:mt-10">{site.heroLine}</p>

          <div className="fade-late relative mt-10 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <a href={site.links.bookCall} className="pill pill-accent" target="_blank" rel="noopener noreferrer">
                {hero.primaryCta} <span aria-hidden="true" className="arrow">→</span>
              </a>
            </Magnetic>
            <Link href="#work" className="pill pill-ghost group">
              {hero.secondaryCta}
              <span aria-hidden="true" className="arrow rotate-90">→</span>
            </Link>
            <Scribble label={ui.response} value={site.responseTime} />
          </div>

          <ul className="fade-late mt-10 flex flex-wrap justify-center gap-2">
            {hero.promises.map((p) => (
              <li key={p} className="chip">
                <Icon name="check" className="size-3.5 text-vermilion" />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-16 w-full">
            <PrintFan snaps={snaps} />
          </div>
        </div>
      </section>

      {/* Film: opens to full screen as you scroll */}
      <Trailer src={trailer.src} poster={trailer.poster} label={trailer.label} />

      {/* The studio in brief, as a word search */}
      <WordSearch phrases={marquee} />

      {/* Studio */}
      <section id="studio" aria-labelledby="studio-heading" className="frame py-24 md:py-40">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 md:col-span-4">
            <div className="md:sticky md:top-32">
              <h2 id="studio-heading" className="index">
                <span>2.0</span>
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
            <ul className="mt-20 md:mt-28">
              {pillars.map((p, i) => (
                <Reveal
                  as="li"
                  key={p.title}
                  delay={i * 0.08}
                  className="grid grid-cols-[4.5rem_1fr] gap-x-5 gap-y-3 border-t hairline py-9 md:grid-cols-[7.5rem_1fr]"
                >
                  <span aria-hidden="true" className="display row-span-2 text-[clamp(2.6rem,1.6rem+2.6vw,4.4rem)] leading-[0.85] font-extrabold tracking-[-0.05em] text-vermilion">
                    {roman[i]}
                  </span>
                  <h3 className="t-sm">{p.title}</h3>
                  <p className="max-w-lg leading-relaxed text-soft">{p.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Work: a scroll wheel of the three cases */}
      <CaseWheel cases={work} index="3.0" {...sections.work} />

      {/* What you get: a bento of the four things you keep */}
      <section aria-labelledby="get-heading" className="frame py-24 md:py-40">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 md:col-span-4">
            <Index n="4.0">{sections.get.eyebrow}</Index>
          </div>
          <SplitHeading id="get-heading" text={sections.get.heading} em={["keep"]} className="t-lg col-span-12 md:col-span-8" />
        </div>
        <ul className="mt-16 grid gap-3 md:mt-20 md:grid-cols-4 md:grid-rows-[repeat(2,minmax(15rem,auto))]">
          {whatYouGet.map((item, i) => {
            const lead = i === 0;
            return (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 0.08}
                className={lead ? "md:col-span-2 md:row-span-2" : i === 3 ? "md:col-span-2" : ""}
              >
                <Spot
                  className={`flex h-full flex-col justify-between gap-10 rounded-[22px] p-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 md:p-9 ${
                    lead ? "bg-vermilion text-on-accent" : "border hairline bg-card"
                  }`}
                >
                  <span
                    className={`display leading-[0.8] font-extrabold tracking-[-0.06em] ${
                      lead ? "text-[clamp(6rem,4rem+8vw,13rem)]" : "text-[clamp(2.6rem,2rem+1.4vw,3.6rem)] text-vermilion"
                    }`}
                  >
                    {pad(i + 1)}
                  </span>
                  <div>
                    <h3 className={lead ? "t-md font-semibold" : "t-sm"}>{item.title}</h3>
                    <p className={`mt-3 max-w-md leading-relaxed ${lead ? "text-lg" : "text-soft"}`}>{item.text}</p>
                  </div>
                </Spot>
              </Reveal>
            );
          })}
        </ul>
      </section>

      {/* Services: list beside an orbit */}
      <section id="services" aria-labelledby="services-heading" className="frame pb-24 md:pb-40">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 md:col-span-4">
            <Index n="5.0">{sections.services.eyebrow}</Index>
          </div>
          <SplitHeading id="services-heading" text={sections.services.heading} em={["one", "team"]} className="t-lg col-span-12 md:col-span-8" />
        </div>
        <div className="mt-16 md:mt-20">
          <ServiceOrbit services={services} />
        </div>
        <Reveal className="mt-14">
          <Spot className="flex flex-col gap-8 overflow-hidden rounded-[22px] border hairline bg-card p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <h3 className="t-md">{askCard.title}</h3>
              <p className="mt-3 max-w-lg text-soft">{askCard.text}</p>
            </div>
            <Magnetic>
              <a href={site.links.bookCall} className="pill pill-accent shrink-0" target="_blank" rel="noopener noreferrer">
                {askCard.cta} <span aria-hidden="true" className="arrow">→</span>
              </a>
            </Magnetic>
          </Spot>
        </Reveal>
      </section>

      {/* Process: stacking cards */}
      <section id="process" aria-labelledby="process-heading" className="frame pb-20">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 md:col-span-4">
            <Index n="6.0">{sections.process.eyebrow}</Index>
          </div>
          <SplitHeading id="process-heading" text={sections.process.heading} em={["surprises"]} className="t-lg col-span-12 md:col-span-8" />
        </div>
        <div className="mt-16">
          <ProcessStack steps={process} />
        </div>
      </section>

      {/* Testimonials: intentionally empty until real quotes are approved */}
      {testimonials.length === 0 && (
        <section aria-labelledby="kind-words" className="frame pb-24">
          <div className="flex flex-wrap items-baseline justify-between gap-4 rounded-[22px] border border-dashed hairline px-7 py-8">
            <p className="index">
              <span>—</span>
              {sections.testimonials.eyebrow}
            </p>
            <h2 id="kind-words" className="display text-2xl font-light tracking-[-0.03em] text-dim">
              {sections.testimonials.heading}
            </h2>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-heading" className="frame pb-24 md:pb-40">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 md:col-span-4">
            <div className="md:sticky md:top-32">
              <Index n="7.0">{sections.faq.eyebrow}</Index>
              <SplitHeading id="faq-heading" text={sections.faq.heading} em={["straight"]} className="t-lg mt-8" />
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
      <section id="contact" aria-labelledby="contact-heading" className="relative flex min-h-svh flex-col justify-center overflow-hidden py-28">
        <div aria-hidden="true" className="blueprint absolute inset-0" />
        <div className="frame relative">
          <Index n="8.0">{contact.eyebrow}</Index>
          <FlexText as="h2" id="contact-heading" text={contact.headline} em={["stuck."]} rise={false} sweepDelay={300} className="t-xl mt-10 max-w-6xl" />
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
                  [ui.response, site.responseTime],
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
        </div>
      </section>
    </>
  );
}
