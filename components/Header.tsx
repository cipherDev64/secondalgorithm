"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { Logo } from "./Logo";

const ease = [0.22, 1, 0.36, 1] as const;

// Floating pill navigation. Collapses to a menu panel below 1024px.
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <motion.header
      initial={{ y: -16 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease }}
      className="sticky top-0 z-50 px-3 pt-3 md:px-4 md:pt-4"
    >
      <div className="mx-auto max-w-[880px] rounded-[20px] border border-line bg-card/80 backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between gap-4 pr-2 pl-3">
          <Link href="/" className="flex items-center gap-2.5 rounded-full" aria-label={`${site.name}, home`}>
            <Logo size={30} priority />
            <span className="text-[1.05rem] font-semibold tracking-tight">{site.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-sm font-medium">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-soft">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.links.bookCall}
              className="btn btn-accent hidden !px-4 !py-2 sm:inline-flex"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a call
            </a>
            <button
              type="button"
              className="btn btn-ghost !px-4 !py-2 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease }}
              className="overflow-hidden lg:hidden"
            >
              <ul className="flex flex-col border-t border-line px-4 pt-3 pb-2">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="block py-3 text-2xl font-medium tracking-tight" onClick={() => setOpen(false)}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="px-4 pb-4">
                <a href={site.links.bookCall} className="btn btn-accent w-full" target="_blank" rel="noopener noreferrer">
                  Book a call
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
