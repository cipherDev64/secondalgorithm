"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { ui } from "@/content/pages";
import { nav, site } from "@/content/site";
import { Clock } from "./Clock";
import { Logo } from "./Logo";
import { ease } from "./Motion";

const spring = { type: "spring", stiffness: 380, damping: 34 } as const;

function NavPills({ id, active }: { id: string; active: string | null }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const lit = hovered ?? active;
  return (
    <ul
      onMouseLeave={() => setHovered(null)}
      className="flex items-center gap-0.5 rounded-full border hairline bg-card/70 p-1 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
    >
      {nav.map((item) => (
        <li key={item.href} className="relative">
          {lit === item.href && (
            <motion.span
              layoutId={id}
              transition={spring}
              aria-hidden="true"
              className={`absolute inset-0 rounded-full ${hovered && hovered !== active ? "bg-card-hi" : "bg-text"}`}
            />
          )}
          <Link
            href={item.href}
            aria-current={active === item.href ? "location" : undefined}
            onMouseEnter={() => setHovered(item.href)}
            onFocus={() => setHovered(item.href)}
            onBlur={() => setHovered(null)}
            className={`relative block rounded-full px-3 py-2 text-[0.8rem] font-medium transition-colors duration-300 md:px-4 md:text-[0.84rem] ${
              lit === item.href && !(hovered && hovered !== active) ? "text-[#0b0b0c]" : "text-soft hover:text-text"
            }`}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Navigation in three parts:
// - a status strip with live Bengaluru time and the response promise, which folds away once you scroll;
// - a bar with the logo, a pill nav whose highlight follows the section you're reading, and Book a call;
// - on phones the pill nav moves to a dock at the bottom of the screen, within thumb reach.
export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => setCompact(y > 40));

  // Scroll spy: the section crossing the middle of the screen is the active one.
  useEffect(() => {
    if (pathname !== "/") {
      setActive(null);
      return;
    }
    const ids = [...nav.map((n) => n.href.split("#")[1]), "contact", "top"];
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const hit = nav.find((n) => n.href === `/#${e.target.id}`);
          setActive(hit ? hit.href : null);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <motion.div
          aria-hidden="true"
          animate={{ opacity: compact ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-base via-base/75 to-transparent"
        />

        <motion.div
          initial={false}
          animate={{ height: compact ? 0 : 34, opacity: compact ? 0 : 1 }}
          transition={{ duration: 0.5, ease }}
          className="relative hidden overflow-hidden border-b hairline md:block"
        >
          <div className="frame label flex h-[34px] items-center justify-between gap-6 text-soft">
            <p className="flex items-center gap-2.5">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-vermilion opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-1.5 rounded-full bg-vermilion" />
              </span>
              {site.location.split(",")[0]}
              <span className="text-text">
                <Clock timeZone={site.timezone} /> IST
              </span>
            </p>
            <a href={site.links.email} className="link-soft hidden normal-case tracking-normal lg:block text-[0.78rem]">
              {site.emailAddress}
            </a>
            <p>
              {ui.response} · <span className="text-text">{site.responseTime}</span>
            </p>
          </div>
        </motion.div>

        <div className="frame relative grid h-16 grid-cols-[1fr_auto] items-center gap-4 md:h-[72px] md:grid-cols-[1fr_auto_1fr]">
          <Link href="/" className="group flex items-center gap-3 justify-self-start" aria-label={`${site.name}, home`}>
            <motion.span whileHover={{ rotate: -90 }} transition={{ duration: 0.8, ease }} className="inline-flex">
              <Logo size={28} priority />
            </motion.span>
            <span className="display text-[1.02rem] font-semibold tracking-[-0.02em] whitespace-nowrap md:max-lg:sr-only">{site.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <NavPills id="nav-top" active={active} />
          </nav>

          <a
            href={site.links.bookCall}
            target="_blank"
            rel="noopener noreferrer"
            className="pill pill-accent justify-self-end !px-4 !py-2.5 text-[0.84rem]"
          >
            {ui.bookCall} <span aria-hidden="true" className="arrow arrow-ne">↗</span>
          </a>
        </div>
      </motion.header>

      <motion.nav
        aria-label="Main"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.1, ease, delay: 0.6 }}
        className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 md:hidden"
      >
        <NavPills id="nav-dock" active={active} />
      </motion.nav>
    </>
  );
}
