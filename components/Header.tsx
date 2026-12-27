"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ui } from "@/content/pages";
import { nav, site } from "@/content/site";
import { Logo } from "./Logo";
import { ease } from "./Motion";

// One floating bar: logo, links, Book a call. Below the lg breakpoint the links fold into a menu that opens under the bar.
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // The section crossing the middle of the screen is the current one.
  useEffect(() => {
    setOpen(false);
    setActive(null);
    if (pathname !== "/") return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(nav.find((n) => n.href === `/#${e.target.id}`)?.href ?? null);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Escape or a tap outside closes the menu; Escape puts focus back on the button.
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const outside = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    wide.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header ref={bar} className="fixed inset-x-0 top-3 z-50 mx-auto w-full max-w-5xl px-3 md:top-4">
      <nav aria-label="Main" className="rounded-panel bg-card shadow-lift">
        <ul className="flex h-16 items-center gap-1 pr-2 pl-4 md:pl-5">
          <li className="mr-auto">
            <Link href="/" className="flex min-h-12 items-center gap-2.5" aria-label={`${site.name}, home`} onClick={() => setOpen(false)}>
              <Logo size={30} priority />
              <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap">{site.name}</span>
            </Link>
          </li>
          {nav.map((item) => (
            <li key={item.href} className="hidden lg:block">
              <Link
                href={item.href}
                aria-current={active === item.href ? "location" : undefined}
                className={`block rounded-full px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 hover:bg-card-hi ${active === item.href ? "bg-card-hi" : ""}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="ml-3 hidden sm:block">
            <a href={site.links.bookCall} target="_blank" rel="noopener noreferrer" className="pill pill-ink">
              {ui.bookCall}
            </a>
          </li>
          <li className="ml-1 lg:hidden">
            <button
              ref={toggle}
              type="button"
              className="round"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? ui.close : ui.menu}
              onClick={() => setOpen((v) => !v)}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current" strokeWidth={2} strokeLinecap="round">
                <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 9h16M4 15h16"} />
              </svg>
            </button>
          </li>
        </ul>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              id="site-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease }}
              className="max-h-[calc(100dvh-7rem)] overflow-y-auto px-4 lg:hidden"
            >
              {nav.map((item) => (
                <li key={item.href} className="border-t hairline">
                  <Link href={item.href} onClick={() => setOpen(false)} className="t-md flex min-h-14 items-center justify-between py-3">
                    {item.label} <span aria-hidden="true" className="text-vermilion-deep">→</span>
                  </Link>
                </li>
              ))}
              <li className="py-4 sm:hidden">
                <a href={site.links.bookCall} target="_blank" rel="noopener noreferrer" className="pill pill-accent w-full">
                  {ui.bookCall}
                </a>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
