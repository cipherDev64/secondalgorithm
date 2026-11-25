"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ui } from "@/content/pages";
import { legal, nav, site, socials } from "@/content/site";
import { services } from "@/content/services";
import { Clock } from "./Clock";
import { Logo } from "./Logo";

// Footer: link columns over a full-width serif wordmark that rises into place as you reach the end.
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["45%", "0%"]);
  const letters = site.name.split("");

  return (
    <footer ref={ref} className="relative overflow-hidden border-t hairline pt-20 pb-28 md:pb-32">
      <div className="frame grid-12 gap-y-12">
        <div className="col-span-12 md:col-span-5">
          <Link href="/" className="inline-flex items-center gap-3" aria-label={`${site.name}, home`}>
            <Logo size={36} />
            <span className="font-medium tracking-tight">{site.name}</span>
          </Link>
          <p className="t-md mt-8 max-w-md">
            {site.tagline.split(". ").map((line, i, all) => (
              <span key={i} className={`block ${i ? "italic text-soft" : ""}`}>
                {line}
                {i < all.length - 1 ? "." : ""}
              </span>
            ))}
          </p>
          <a href={site.links.email} className="u-line u-line-static mt-8 inline-block text-lg">
            {site.emailAddress}
          </a>
        </div>

        <nav aria-label="Footer" className="col-span-6 md:col-span-2 md:col-start-7">
          <p className="label text-dim">Studio</p>
          <ul className="mt-5 space-y-2.5">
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
          <p className="label text-dim">Services</p>
          <ul className="mt-5 space-y-2.5">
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
          <p className="label text-dim">Follow</p>
          <ul className="mt-5 space-y-2.5">
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="link-soft" target="_blank" rel="noopener noreferrer">
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="label mt-10 text-dim">{ui.localTime}</p>
          <p className="mt-2 text-soft">
            <Clock timeZone={site.timezone} className="text-text" /> · {site.timezone}
          </p>
        </div>
      </div>

      <div aria-hidden="true" className="mt-20 overflow-hidden md:mt-28">
        <motion.p
          style={{ y }}
          className="serif flex justify-center px-2 text-[clamp(3rem,15.5vw,16rem)] leading-[0.78] tracking-[-0.04em] whitespace-nowrap select-none"
        >
          {letters.map((ch, i) => (
            <span key={i} className={i >= site.name.indexOf(" ") + 1 ? "italic text-vermilion" : ""}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </motion.p>
      </div>

      <div className="frame mt-10 flex flex-col gap-3 text-sm text-soft md:flex-row md:items-center md:justify-between">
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
