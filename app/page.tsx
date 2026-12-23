import Link from "next/link";
import { Badge } from "@/components/Badge";
import { CaseWheel } from "@/components/CaseWheel";
import { Clock } from "@/components/Clock";
import { FlexText } from "@/components/FlexText";
import { PrintFan, type Snap } from "@/components/HeroPhotos";
import { HeroStage } from "@/components/HeroStage";
import { FaqItem, PhotoFrame, Reveal, SplitHeading, WordReveal } from "@/components/Motion";
import { ProcessStack } from "@/components/ProcessStack";
import { ServiceOrbit } from "@/components/ServiceOrbit";
import { Stage3D } from "@/components/Stage3D";
import { Tilt } from "@/components/Tilt";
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
      {/* The 3D stage behind the page: it draws its objects over elements marked data-stage (see components/three/stage.ts). */}
      <Stage3D />

      {/* Hero: the tagline over the solid 3D logo, with prints scattered around it */}
      <HeroStage snaps={snaps}>
        <FlexText text={site.tagline} em={["notice."]} dimFrom={1} className="t-hero" />

        <p className="lift-late mt-6 max-w-xl text-lg leading-relaxed text-soft md:mt-8">{site.heroLine}</p>

        <div className="fade-late relative mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={site.links.bookCall} className="pill pill-accent" target="_blank" rel="noopener noreferrer">
            {hero.primaryCta} <span aria-hidden="true" className="arrow">→</span>
          </a>
          <Link href="#work" className="pill pill-ghost group">
            {hero.secondaryCta}
            <span aria-hidden="true" className="arrow rotate-90">→</span>
          </Link>
        </div>

        <div className="mt-16 w-full">
          <PrintFan snaps={snaps} />
        </div>
      </HeroStage>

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
                <PhotoFrame photo={manifesto.image} className="aspect-[3/4] w-full" sizes="(min-width: 768px) 30vw, 100vw" />
              </Reveal>
            </div>
          </div>
          <div className="col-span-12 md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-6">
            <WordReveal text={manifesto.text} className="t-md" />
            <Reveal className="mt-14 md:hidden">
              <PhotoFrame photo={manifesto.image} className="aspect-[4/3] w-full" sizes="100vw" />
            </Reveal>
            <ul className="mt-20 md:mt-28">
              {pillars.map((p, i) => (
                <Reveal
                  as="li"
                  key={p.title}
                  delay={i * 0.08}
                  className="grid grid-cols-[4.5rem_1fr] gap-x-5 gap-y-3 border-t hairline py-9 md:grid-cols-[7.5rem_1fr]"
                >
                  <span aria-hidden="true" className="display row-span-2 text-[clamp(2.6rem,1.6rem+2.6vw,4.4rem)] leading-[0.85] font-light tracking-[-0.04em] text-dim">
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
          <SplitHeading id="get-heading" text={sections.get.heading} className="t-lg col-span-12 md:col-span-8" />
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
                <Tilt className="h-full" max={lead ? 6 : 10}>
                  <div
                    className={`flex h-full flex-col justify-between gap-10 rounded-[20px] p-7 [transform-style:preserve-3d] md:p-9 ${
                      lead ? "bg-vermilion text-ink" : "border hairline bg-card"
                    }`}
                  >
                    <span
                      className={`display z-lift-2 leading-[0.8] font-light tracking-[-0.04em] ${
                        lead ? "text-[clamp(6rem,4rem+8vw,13rem)]" : "text-[clamp(2.6rem,2rem+1.4vw,3.6rem)] text-dim"
                      }`}
                    >
                      {pad(i + 1)}
                    </span>
                    <div className="z-lift-1">
                      <h3 className={lead ? "t-md font-semibold" : "t-sm"}>{item.title}</h3>
                      <p className={`mt-3 max-w-md leading-relaxed ${lead ? "text-lg" : "text-soft"}`}>{item.text}</p>
                    </div>
                  </div>
                </Tilt>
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
          <SplitHeading id="services-heading" text={sections.services.heading} className="t-lg col-span-12 md:col-span-8" />
        </div>
        <div className="mt-16 md:mt-20">
          <ServiceOrbit services={services} />
        </div>
        <Reveal className="mt-14">
          <div className="flex flex-col gap-8 overflow-hidden rounded-[20px] border hairline bg-card p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <h3 className="t-md">{askCard.title}</h3>
              <p className="mt-3 max-w-lg text-soft">{askCard.text}</p>
            </div>
            <a href={site.links.bookCall} className="pill pill-accent shrink-0" target="_blank" rel="noopener noreferrer">
              {askCard.cta} <span aria-hidden="true" className="arrow">→</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* Process: stacking cards */}
      <section id="process" aria-labelledby="process-heading" className="frame pb-20">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 md:col-span-4">
            <Index n="6.0">{sections.process.eyebrow}</Index>
          </div>
          <SplitHeading id="process-heading" text={sections.process.heading} className="t-lg col-span-12 md:col-span-8" />
        </div>
        <div className="mt-16">
          <ProcessStack steps={process} />
        </div>
      </section>

      {/* Testimonials: TODO. The section is left out until real, approved quotes exist in
          content/home.ts (`testimonials`); a placeholder row is never shown to visitors. */}

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-heading" className="frame pb-24 md:pb-40">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 md:col-span-4">
            <div className="md:sticky md:top-32">
              <Index n="7.0">{sections.faq.eyebrow}</Index>
              <SplitHeading id="faq-heading" text={sections.faq.heading} className="t-lg mt-8" />
              <div aria-hidden="true" data-stage="faq" className="mt-10 hidden aspect-square w-[min(100%,20rem)] md:block" />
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
        <div aria-hidden="true" data-stage="contact" className="absolute right-4 bottom-32 aspect-square w-[36vw] md:bottom-auto md:top-[9%] md:right-[5%] md:w-[min(34vw,56svh)]" />
        <div className="frame relative">
          <Index n="8.0">{contact.eyebrow}</Index>
          <FlexText as="h2" id="contact-heading" text={contact.headline} rise={false} sweepDelay={300} className="t-xl mt-10 max-w-6xl" />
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
