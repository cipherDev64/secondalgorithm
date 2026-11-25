"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { ui } from "@/content/pages";
import { nav, site } from "@/content/site";
import { Clock } from "./Clock";
import { Logo } from "./Logo";
import { Magnetic, ease } from "./Motion";

const spring = { type: "spring", stiffness: 380, damping: 34 } as const;

// Two pieces of navigation:
// - a quiet top bar (logo, live Bengaluru time, Book a call) that slips away while you scroll down;
// - a floating dock at the bottom whose highlight glides to whichever section you're reading.
export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (y < 120 || y < prev - 4) setHidden(false);
    else if (y > prev + 4) setHidden(true);
  });

  // Scroll spy: the section crossing the middle of the screen is the active one.
  useEffect(() => {
    if (pathname !== "/") {
      setActive(null);
      return;
    }
    // "contact" isn't in the dock; reaching it clears the highlight.
    const ids = [...nav.map((n) => n.href.split("#")[1]), "contact"];
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id === "contact" ? null : `/#${e.target.id}`);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const lit = hovered ?? active;

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: hidden ? -90 : 0, opacity: 1 }}
        transition={{ ...spring, opacity: { duration: 0.8, ease } }}
        onFocusCapture={() => setHidden(false)}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="frame flex h-16 items-center justify-between gap-6 md:h-20">
          <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name}, home`}>
            <motion.span whileHover={{ rotate: -90 }} transition={{ duration: 0.8, ease }} className="inline-flex">
              <Logo size={28} priority />
            </motion.span>
            <span className="text-[0.95rem] font-medium tracking-tight">{site.name}</span>
          </Link>

          <p className="label hidden items-center gap-3 text-soft md:flex">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-vermilion opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-vermilion" />
            </span>
            {site.location.split(",")[0]}
            <span className="text-text">
              <Clock timeZone={site.timezone} /> IST
            </span>
          </p>

          <Magnetic strength={0.2}>
            <a
              href={site.links.bookCall}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[0.9rem] font-medium"
            >
              <span className="u-line">Book a call</span>
              <span aria-hidden="true" className="arrow arrow-ne">
                ↗
              </span>
            </a>
          </Magnetic>
        </div>
      </motion.header>

      <motion.nav
        aria-label="Main"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.1, ease, delay: 0.6 }}
        className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 md:bottom-6"
      >
        <ul
          onMouseLeave={() => setHovered(null)}
          className="flex items-center gap-0.5 rounded-full border hairline bg-card/75 p-1.5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
        >
          {nav.map((item) => (
            <li key={item.href} className="relative">
              {lit === item.href && (
                <motion.span
                  layoutId="dock-pill"
                  transition={spring}
                  aria-hidden="true"
                  className={`absolute inset-0 rounded-full ${hovered ? "bg-card-hi" : "bg-text"}`}
                />
              )}
              <Link
                href={item.href}
                aria-current={active === item.href ? "location" : undefined}
                onMouseEnter={() => setHovered(item.href)}
                onFocus={() => setHovered(item.href)}
                onBlur={() => setHovered(null)}
                className={`relative block rounded-full px-3 py-2 text-[0.8rem] font-medium transition-colors duration-300 md:px-4 md:text-[0.85rem] ${
                  lit === item.href && !hovered ? "text-[#0b0b0c]" : "text-soft hover:text-text"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="ml-1 hidden sm:block">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label={ui.backToTop}
              className="grid size-9 place-items-center rounded-full bg-vermilion text-on-accent transition-transform duration-500 hover:-translate-y-0.5"
            >
              <span aria-hidden="true">↑</span>
            </button>
          </li>
        </ul>
      </motion.nav>
    </>
  );
}
