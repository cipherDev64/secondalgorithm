import Link from "next/link";
import { legal, nav, site, socials } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="container-x pb-6">
      <div className="card grid-12 gap-y-12 p-8 md:p-12">
        <div className="col-span-12 md:col-span-5">
          <Link href="/" className="inline-flex items-center gap-3" aria-label={`${site.name}, home`}>
            <Logo size={40} />
            <span className="text-xl font-semibold tracking-tight">{site.name}</span>
          </Link>
          <p className="display-md mt-8 max-w-sm">{site.tagline}</p>
          <a href={site.links.email} className="link-soft mt-6 inline-block font-semibold">
            {site.emailAddress}
          </a>
        </div>

        <nav aria-label="Footer" className="col-span-6 md:col-span-2 md:col-start-7">
          <p className="label text-soft">Studio</p>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-soft">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.links.bookCall} className="link-soft" target="_blank" rel="noopener noreferrer">
                Book a call
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Services" className="col-span-6 md:col-span-2">
          <p className="label text-soft">Services</p>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="link-soft">
                  {s.name.split(" & ")[0]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-12 md:col-span-2">
          <p className="label text-soft">Follow</p>
          <ul className="mt-5 space-y-3 text-sm">
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="link-soft" target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-3 px-2 pt-6 text-sm text-soft md:flex-row md:items-center md:justify-between">
        <p>{site.copyright}</p>
        <ul className="flex gap-6">
          {legal.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="link-soft">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
