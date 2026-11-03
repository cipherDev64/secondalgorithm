import Link from "next/link";
import { Film } from "@/components/Film";
import { Placeholder } from "@/components/Placeholder";
import { contact, faq, film, manifesto, marquee, pillars, process, testimonials, whatYouGet } from "@/content/home";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { work } from "@/content/work";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="container-x pt-14 pb-16 md:pt-24 md:pb-24">
        <div className="grid-12 gap-y-10">
          <p className="label col-span-12 text-soft reveal">Creative technology studio · Bengaluru</p>
          <h1 className="display-xl col-span-12 lg:col-span-11 reveal">
            Taste on the surface.
            <br />
            <em className="italic">Logic</em> <span className="marker">underneath.</span>
          </h1>
          <div className="col-span-12 hidden items-start gap-3 md:col-span-5 md:flex reveal">
            <span aria-hidden="true" className="mt-2 inline-block size-3 shrink-0 rounded-full bg-vermilion" />
            <p className="max-w-xs text-soft">{site.promise}</p>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7 reveal">
            <p className="text-lg leading-relaxed md:text-xl">{site.heroLine}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.links.bookCall} className="btn btn-accent" target="_blank" rel="noopener noreferrer">
                Start a conversation <span aria-hidden="true">→</span>
              </a>
              <Link href="#work" className="btn btn-ghost">
                See our work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Film band */}
      <section aria-labelledby="film-heading" className="container-x pb-20 md:pb-28">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="film-heading" className="label text-soft">
            What we make, in twenty seconds
          </h2>
          <span className="label hidden text-soft sm:inline">07 services</span>
        </div>
        <div className="reveal">
          <Film src={film.src} label={film.label} />
        </div>
      </section>

      {/* Marquee */}
      <section aria-label="About the studio in brief" className="marquee overflow-hidden border-y border-line py-6 md:py-8">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {marquee.map((phrase) => (
                <li key={phrase} className="flex items-center whitespace-nowrap font-display text-3xl md:text-5xl">
                  <span className="px-6 md:px-10">{phrase}</span>
                  <span aria-hidden="true" className="text-2xl text-vermilion md:text-4xl">
                    ✳
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* Studio */}
      <section id="studio" aria-labelledby="studio-heading" className="container-x py-24 md:py-36">
        <div className="grid-12 gap-y-8">
          <h2 id="studio-heading" className="label col-span-12 text-soft md:col-span-3">
            {manifesto.label}
          </h2>
          <p className="display-md col-span-12 md:col-span-9 reveal">{manifesto.text}</p>
        </div>

        <div className="grid-12 mt-20 gap-y-10 md:mt-28">
          {pillars.map((p, i) => (
            <article key={p.title} className="col-span-12 border-t border-text pt-6 md:col-span-4 reveal">
              <p className="label text-soft">{pad(i + 1)}</p>
              <h3 className="mt-6 font-display text-3xl md:text-4xl">{p.title}</h3>
              <p className="mt-4 max-w-sm leading-relaxed text-soft">{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" aria-labelledby="services-heading" className="bg-surface py-24 md:py-32">
        <div className="container-x">
          <div className="grid-12 gap-y-6">
            <p className="label col-span-12 text-soft md:col-span-3">Services</p>
            <h2 id="services-heading" className="display-lg col-span-12 md:col-span-9 reveal">
              Seven ways we can help, one team doing all of them.
            </h2>
          </div>
          <ul className="mt-16 border-t border-text md:mt-20">
            {services.map((s, i) => (
              <li key={s.slug} className="border-b border-line">
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid-12 items-baseline gap-y-2 py-7 transition-colors duration-500 md:py-9"
                >
                  <span className="label col-span-12 text-soft md:col-span-1">{pad(i + 1)}</span>
                  <span className="col-span-12 font-display text-2xl transition-transform duration-500 group-hover:translate-x-2 md:col-span-6 md:text-3xl">
                    {s.name}
                  </span>
                  <span className="col-span-11 text-soft md:col-span-4">{s.oneLiner}</span>
                  <span
                    aria-hidden="true"
                    className="col-span-1 justify-self-end text-xl transition-transform duration-500 group-hover:translate-x-1 group-hover:text-vermilion"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Work */}
      <section id="work" aria-labelledby="work-heading" className="container-x py-24 md:py-36">
        <div className="grid-12 gap-y-6">
          <p className="label col-span-12 text-soft md:col-span-3">Selected work</p>
          <h2 id="work-heading" className="display-lg col-span-12 md:col-span-9 reveal">
            Three projects. Each one taught us something.
          </h2>
        </div>

        <div className="grid-12 mt-16 gap-y-16 md:mt-24">
          {work.map((w, i) => {
            const layout = [
              "md:col-span-7",
              "md:col-span-5 md:mt-40",
              "md:col-span-8 md:col-start-3",
            ][i];
            return (
              <article key={w.slug} className={`col-span-12 ${layout} reveal`}>
                <Link href={`/work/${w.slug}`} className="group block rounded-[16px]">
                  <Placeholder
                    label={w.imageLabel}
                    className={`${i === 1 ? "aspect-[4/5]" : "aspect-[16/10]"} transition-transform duration-700 group-hover:-translate-y-1`}
                  />
                </Link>
                <p className="label mt-6 text-soft">{w.category}</p>
                <h3 className="mt-3 font-display text-3xl md:text-4xl">{w.name}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-soft">{w.summary}</p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
                  <Link href={`/work/${w.slug}`} className="link-underline">
                    Read the case<span className="sr-only">: {w.name}</span> <span aria-hidden="true">→</span>
                  </Link>
                  {w.link && (
                    <a href={w.link} className="link-underline" target="_blank" rel="noopener noreferrer">
                      Visit site<span className="sr-only"> for {w.name}</span> <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* What you get */}
      <section aria-labelledby="get-heading" className="container-x pb-24 md:pb-36">
        <div className="rounded-[16px] border border-line bg-surface p-8 md:p-14">
          <div className="grid-12 gap-y-6">
            <p className="label col-span-12 text-soft md:col-span-3">What you get</p>
            <h2 id="get-heading" className="display-md col-span-12 md:col-span-9">
              Real things you can hold onto when we&rsquo;re done.
            </h2>
          </div>
          <ul className="grid-12 mt-12 gap-y-10">
            {whatYouGet.map((item, i) => (
              <li key={item.title} className="col-span-12 flex gap-5 md:col-span-6 reveal">
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-vermilion text-sm font-bold text-on-accent"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl">{item.title}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-soft">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section id="process" aria-labelledby="process-heading" className="border-t border-line py-24 md:py-36">
        <div className="container-x">
          <div className="grid-12 gap-y-6">
            <p className="label col-span-12 text-soft md:col-span-3">Process</p>
            <h2 id="process-heading" className="display-lg col-span-12 md:col-span-9 reveal">
              Four steps. No surprises.
            </h2>
          </div>
          <ol className="grid-12 mt-16 gap-y-12 md:mt-24">
            {process.map((step, i) => (
              <li key={step.title} className="col-span-12 sm:col-span-6 lg:col-span-3 reveal">
                <p className="font-display text-6xl text-vermilion md:text-7xl" aria-hidden="true">
                  {pad(i + 1)}
                </p>
                <h3 className="mt-6 font-display text-3xl">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-soft">{step.text}</p>
                <p className="label mt-5">Timeline · {step.timeline}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials: intentionally empty until real quotes are approved */}
      {testimonials.length === 0 && (
        <section aria-labelledby="kind-words" className="container-x pb-24 md:pb-36">
          <div className="rounded-[16px] border border-dashed border-line p-8 text-center md:p-12">
            <h2 id="kind-words" className="label text-soft">
              Testimonials · TODO
            </h2>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-heading" className="bg-surface py-24 md:py-32">
        <div className="container-x grid-12 gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <p className="label text-soft">FAQ</p>
            <h2 id="faq-heading" className="display-md mt-4">
              Good questions, straight answers.
            </h2>
          </div>
          <div className="col-span-12 border-t border-text md:col-span-8">
            {faq.map((item) => (
              <details key={item.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl md:text-2xl [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="font-sans text-2xl transition-transform duration-500 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" aria-labelledby="contact-heading" className="container-x py-24 md:py-40">
        <p className="label text-soft">{contact.label}</p>
        <h2 id="contact-heading" className="display-xl mt-6 max-w-5xl reveal">
          {contact.headline}
        </h2>
        <div className="grid-12 mt-12 gap-y-10">
          <div className="col-span-12 md:col-span-6">
            <p className="text-lg leading-relaxed md:text-xl">{contact.invitation}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={site.links.bookCall} className="btn btn-accent" target="_blank" rel="noopener noreferrer">
                Book a call <span aria-hidden="true">→</span>
              </a>
              <a href={site.links.email} className="link-underline text-lg font-semibold">
                {site.emailAddress}
              </a>
            </div>
          </div>
          <dl className="col-span-12 grid gap-6 sm:grid-cols-3 md:col-span-5 md:col-start-8 md:grid-cols-1">
            {[
              ["Response time", site.responseTime],
              ["Location", site.location],
              ["Timezone", site.timezone],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-line pt-4">
                <dt className="label text-soft">{k}</dt>
                <dd className="mt-2 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
