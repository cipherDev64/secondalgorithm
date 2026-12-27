import Link from "next/link";
import type { ReactNode } from "react";
import { ui } from "@/content/pages";
import { services } from "@/content/services";
import { legal, nav, site, socials } from "@/content/site";
import { Clock } from "./Clock";
import { Logo } from "./Logo";

const tones = { sun: "bg-sun", sky: "bg-sky", rose: "bg-rose", mint: "bg-mint" };

function Column({ title, tone, children }: { title: string; tone: keyof typeof tones; children: ReactNode }) {
  return (
    <li>
      <h2 className={`bubble ${tones[tone]}`}>{title}</h2>
      <ul className="mt-4">{children}</ul>
    </li>
  );
}

const link = "flex min-h-11 items-center text-soft underline-offset-4 hover:text-text hover:underline lg:min-h-9";
const external = { target: "_blank", rel: "noopener noreferrer" };

export function Footer() {
  return (
    <footer className="frame pb-6 md:pb-10">
      <section aria-label="Site links" className="rounded-panel bg-card p-6 md:p-12">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" className="flex items-center gap-4 md:gap-6" aria-label={`${site.name}, home`}>
            <Logo size={72} className="size-12 object-contain md:size-18" />
            <span className="t-lg whitespace-nowrap max-sm:text-2xl">{site.name}</span>
          </Link>
          <p className="max-w-md text-lg leading-relaxed text-soft">{site.promise}</p>
        </header>

        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          <Column title="Studio" tone="sun">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </Column>
          <Column title="Services" tone="sky">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={link}>
                  {s.plain}
                </Link>
              </li>
            ))}
          </Column>
          <Column title="Follow" tone="rose">
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} className={link} {...external}>
                  {s.label}
                </a>
              </li>
            ))}
          </Column>
          <Column title="Say hi" tone="mint">
            <li>
              <a href={site.links.bookCall} className={link} {...external}>
                {ui.bookCall}
              </a>
            </li>
            <li>
              <a href={site.links.email} className={`${link} break-all`}>
                {site.emailAddress}
              </a>
            </li>
            <li className="py-2 text-soft">
              {site.location}
              <br />
              <Clock timeZone={site.timezone} /> {ui.localTime.toLowerCase()}
            </li>
          </Column>
        </ul>

        <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-1 border-t hairline pt-5 text-sm text-soft">
          <li className="mr-auto py-2">{site.copyright}</li>
          {legal.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={link}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </footer>
  );
}
