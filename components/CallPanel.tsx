import Image from "next/image";
import type { Photo } from "@/content/images";
import { contact } from "@/content/home";
import { photos } from "@/content/images";
import { site } from "@/content/site";
import { Art, type ArtName } from "./Art";
import { Reveal } from "./Motion";

function Print({ photo, art, tone = "bg-sun" }: { photo?: Photo; art?: ArtName; tone?: string }) {
  return (
    <li className="rounded-tile bg-card p-2 shadow-lift">
      <figure className={`relative aspect-4/5 overflow-hidden rounded-xl ${tone}`}>
        {photo && <Image src={photo.src} alt="" fill sizes="240px" className="object-cover" />}
        {art && <Art name={art} className="absolute inset-0 m-auto scale-115" />}
      </figure>
    </li>
  );
}

// The closing invitation, on every page: one big orange speech bubble.
export function CallPanel({ heading = contact.headline }: { heading?: string }) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="frame pt-16 pb-20 md:pt-24 md:pb-24">
      <Reveal className="panel-tail relative rounded-panel bg-vermilion text-ink">
        <article className="grid overflow-hidden rounded-panel lg:grid-cols-12">
          <header className="flex flex-col items-start p-6 pb-10 sm:p-10 lg:col-span-7 lg:p-16 lg:py-24">
            <p className="bubble">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-vermilion" />
              {contact.eyebrow}
            </p>
            <h2 id="contact-heading" className="t-xl mt-8 max-w-2xl">
              {heading}
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed">{contact.invitation}</p>
            <a href={site.links.bookCall} target="_blank" rel="noopener noreferrer" className="pill pill-ink mt-8 max-sm:w-full hover:bg-card hover:text-text">
              {contact.cta}
            </a>
            <ul className="mt-10 grid w-full max-w-lg gap-x-8 gap-y-5 sm:grid-cols-2">
              <li>
                <p className="text-sm">{contact.write}</p>
                <a href={site.links.email} className="inline-flex min-h-11 items-center font-semibold break-all underline underline-offset-4">
                  {site.emailAddress}
                </a>
              </li>
              <li>
                <p className="text-sm">{contact.reply}</p>
                <p className="flex min-h-11 items-center font-semibold">{site.responseTime}</p>
              </li>
            </ul>
          </header>
          <figure aria-hidden="true" className="relative h-72 overflow-hidden sm:h-96 lg:col-span-5 lg:h-auto lg:overflow-visible">
            <ul className="drift-up absolute top-4 left-6 grid w-[42%] rotate-6 gap-4 lg:-top-10 lg:left-0">
              <Print photo={photos.nsalon} />
              <Print art="web-engineering" tone="bg-sun" />
              <Print photo={photos.upc4} />
            </ul>
            <ul className="drift-down absolute -top-6 right-6 grid w-[42%] rotate-6 gap-4 lg:-top-24 lg:right-10">
              <Print art="automation" tone="bg-lilac" />
              <Print photo={photos.upc3} />
              <Print art="branding" tone="bg-mint" />
            </ul>
          </figure>
        </article>
      </Reveal>
    </section>
  );
}
