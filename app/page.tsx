import Image from "next/image";
import Link from "next/link";
import { Art, type ArtName } from "@/components/Art";
import { CallPanel } from "@/components/CallPanel";
import { Clients } from "@/components/Clients";
import { HeroTitle } from "@/components/HeroTitle";
import { Icon } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { FaqItem, Reveal } from "@/components/Motion";
import { ProcessSteps } from "@/components/ProcessSteps";
import { SectionHead, Tag } from "@/components/SectionHead";
import { ServiceCards } from "@/components/ServiceCards";
import { Trailer } from "@/components/Trailer";
import { WordSearch } from "@/components/WordSearch";
import { WorkCarousel } from "@/components/WorkCarousel";
import { askCard, faq, hero, marquee, sections, trailer, ways } from "@/content/home";
import { photos, type Photo } from "@/content/images";
import { site } from "@/content/site";

const external = { target: "_blank", rel: "noopener noreferrer" };

// The hero fan: things we make, next to places we've made them for. Phones show the middle three.
const fan: { label: string; bubble: string; card: string; place: string; art?: ArtName; photo?: Photo }[] = [
  { label: "Brands", bubble: "bg-card", card: "bg-mint", place: "hidden translate-y-20 -rotate-9 md:block", art: "branding" },
  { label: "Ads", bubble: "bg-rose", card: "bg-card-hi", place: "translate-y-7 -rotate-6 md:-rotate-4", photo: photos.nsalon },
  { label: "Websites", bubble: "bg-card", card: "bg-vermilion", place: "z-10", art: "web-engineering" },
  { label: "Booking sites", bubble: "bg-sky", card: "bg-card-hi", place: "z-1 translate-y-7 rotate-6 md:rotate-4", photo: photos.upc4 },
  { label: "Automations", bubble: "bg-card", card: "bg-lilac", place: "hidden translate-y-20 rotate-9 md:block", art: "automation" },
];

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-heading" className="overflow-hidden pt-28 pb-16 md:pt-36 md:pb-28">
        <header className="frame flex flex-col items-center text-center">
          <Tag>{hero.eyebrow}</Tag>
          <HeroTitle id="hero-heading" text={site.tagline} className="t-hero mt-7 max-w-6xl" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft md:text-xl">{site.heroLine}</p>
          <ul className="mt-8 flex w-full flex-col justify-center gap-3 sm:flex-row">
            <li>
              <a href={site.links.bookCall} className="pill pill-accent w-full" {...external}>
                {hero.primaryCta}
              </a>
            </li>
            <li>
              <Link href="#work" className="pill pill-ghost w-full">
                {hero.secondaryCta}
              </Link>
            </li>
          </ul>
        </header>
        <ul aria-hidden="true" className="mx-auto mt-12 flex max-w-6xl justify-center px-2 pb-8 md:mt-16 md:pb-20">
          {fan.map((f, i) => (
            <li key={f.label} className={`relative -mx-1 w-[36%] shrink-0 md:w-[21%] ${f.place}`}>
              <figure className={`relative aspect-3/4 overflow-hidden rounded-tile shadow-lift md:rounded-panel ${f.card}`}>
                {f.photo && <Image src={f.photo.src} alt="" fill priority sizes="(min-width: 768px) 240px, 36vw" className="object-cover" />}
                {f.art && <Art name={f.art} className="absolute inset-0 m-auto scale-110" />}
              </figure>
              <p className={`bubble absolute bottom-5 shadow-lift max-sm:text-xs md:bottom-8 md:text-lg ${f.bubble} ${i > 2 ? "bubble-end right-2 rotate-6 md:-right-3" : "left-2 -rotate-6 md:-left-3"}`}>{f.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <Trailer src={trailer.src} poster={trailer.poster} label={trailer.label} />

      <section id="services" aria-labelledby="services-heading" className="mt-10 bg-card py-16 md:py-28">
        <article className="frame">
          <SectionHead id="services-heading" {...sections.services} />
          <ServiceCards />
        </article>
      </section>

      <WorkCarousel />

      <WordSearch phrases={marquee} />

      <ProcessSteps />

      <Clients />

      <section id="ways" aria-labelledby="ways-heading" className="frame py-16 md:py-28">
        <SectionHead id="ways-heading" {...sections.ways} />
        <ul className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-3 lg:items-center">
          {ways.map((w, i) => (
            <Reveal as="li" key={w.title} delay={i * 0.06} className={w.featured ? "max-lg:order-first" : ""}>
              <article className={`flex flex-col rounded-panel p-6 md:p-8 ${w.featured ? "bg-text text-card lg:py-12" : "bg-card"}`}>
                <header className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="t-sm">{w.title}</h3>
                  {w.tag && <p className="bubble bubble-end rotate-3 bg-sun">{w.tag}</p>}
                </header>
                <p className="t-lg mt-5 lg:text-4xl xl:text-5xl">{w.big}</p>
                <p className={`mt-3 leading-relaxed ${w.featured ? "text-line" : "text-soft"}`}>{w.text}</p>
                <ul className={`mt-6 border-t pt-5 ${w.featured ? "border-soft" : "hairline"}`}>
                  {w.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 py-2">
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${w.featured ? "bg-vermilion text-ink" : "bg-text text-card"}`}
                      >
                        <Icon name="check" className="size-3" />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <a href={site.links.bookCall} className={`pill mt-6 ${w.featured ? "pill-white hover:bg-vermilion hover:text-ink" : "pill-ghost"}`} {...external}>
                  {w.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </ul>
      </section>

      <section id="faq" aria-labelledby="faq-heading" className="bg-card-hi py-16 md:py-28">
        <article className="frame grid gap-10 lg:grid-cols-12 lg:gap-16">
          <header className="lg:col-span-5">
            <SectionHead id="faq-heading" eyebrow={sections.faq.eyebrow} lines={sections.faq.lines} />
            <aside className="mt-8 max-w-md rounded-tile bg-card p-6 md:mt-10 lg:sticky lg:top-28">
              <span className="grid size-16 place-items-center rounded-full bg-sun">
                <Logo size={34} />
              </span>
              <p className="t-sm mt-5">{askCard.title}</p>
              <p className="mt-2 leading-relaxed text-soft">{askCard.text}</p>
              <a href={site.links.bookCall} className="pill pill-ink mt-5 max-sm:w-full" {...external}>
                {askCard.cta}
              </a>
            </aside>
          </header>
          <ul className="grid content-start gap-3 lg:col-span-7">
            {faq.map((item, i) => (
              <FaqItem key={item.q} id={`faq-${i}`} q={item.q} a={item.a} defaultOpen={i === 0} />
            ))}
          </ul>
        </article>
      </section>

      <CallPanel />
    </>
  );
}
