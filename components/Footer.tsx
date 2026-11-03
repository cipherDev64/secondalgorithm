import Link from "next/link";
import { legal, nav, site, socials } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-x grid-12 gap-y-12 py-16 md:py-24">
        <div className="col-span-12 md:col-span-5">
          <Link href="/" className="inline-flex items-center gap-3" aria-label={`${site.name}, home`}>
            <Logo size={48} />
            <span className="font-display text-2xl">{site.name}</span>
          </Link>
          <p className="display-md mt-8 max-w-md">{site.tagline}</p>
          <a href={site.links.email} className="link-underline mt-6 inline-block text-lg font-semibold">
            {site.emailAddress}
          </a>
        </div>

        <nav aria-label="Footer" className="col-span-6 md:col-span-2 md:col-start-7">
          <p className="label text-soft">Studio</p>
          <ul className="mt-4 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.links.bookCall} className="link-underline" target="_blank" rel="noopener noreferrer">
                Book a call
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Services" className="col-span-6 md:col-span-2">
          <p className="label text-soft">Services</p>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="link-underline">
                  {s.name.split(" & ")[0]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-12 md:col-span-2">
          <p className="label text-soft">Follow</p>
          <ul className="mt-4 space-y-2">
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="link-underline" target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-4 py-6 text-sm text-soft md:flex-row md:items-center md:justify-between">
          <p>{site.copyright}</p>
          <ul className="flex gap-6">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
