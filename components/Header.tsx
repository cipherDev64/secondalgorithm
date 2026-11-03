"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { Logo } from "./Logo";
import { Magnetic, ease } from "./Motion";

const spring = { type: "spring", stiffness: 320, damping: 32 } as const;

// Floating pill navigation. Slides away while scrolling down, springs back on the way up,
// tightens once the page has moved, and a highlight glides between links on hover.
export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    if (y < 240 || y < prev - 2) setHidden(false);
    else if (!open && y > prev + 2) setHidden(true);
  });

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
      animate={{ y: hidden ? -110 : 0 }}
      transition={spring}
      onFocusCapture={() => setHidden(false)}
      className="sticky top-0 z-50 px-3 pt-3 md:px-4 md:pt-4"
    >
      <motion.div
        animate={{ maxWidth: scrolled ? 760 : 880 }}
        transition={spring}
        className={`mx-auto rounded-[20px] border backdrop-blur-xl transition-colors duration-500 ${
          scrolled ? "border-line bg-card/85 shadow-[0_8px_30px_rgba(0,0,0,0.35)]" : "border-line/60 bg-card/60"
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-4 pr-2 pl-3">
          <Link href="/" className="group flex items-center gap-2.5 rounded-full" aria-label={`${site.name}, home`}>
            <motion.span whileHover={{ rotate: -12, scale: 1.06 }} transition={spring} className="inline-flex">
              <Logo size={30} priority />
            </motion.span>
            <span className="text-[1.05rem] font-semibold tracking-tight">{site.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center text-sm font-medium" onMouseLeave={() => setHovered(null)}>
              {nav.map((item) => (
                <li key={item.href} className="relative">
                  {hovered === item.href && (
                    <motion.span
                      layoutId="nav-hover"
                      transition={spring}
                      className="absolute inset-0 rounded-full bg-card-hi"
                      aria-hidden="true"
                    />
                  )}
                  <Link
                    href={item.href}
                    onMouseEnter={() => setHovered(item.href)}
                    onFocus={() => setHovered(item.href)}
                    className="relative block px-3.5 py-2 text-soft transition-colors duration-300 hover:text-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex">
              <Magnetic strength={0.25}>
                <a href={site.links.bookCall} className="btn btn-accent !px-4 !py-2" target="_blank" rel="noopener noreferrer">
                  Book a call
                </a>
              </Magnetic>
            </span>
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-full border border-line lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-4" aria-hidden="true">
                <motion.span
                  animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                  transition={spring}
                  className="absolute top-0 left-0 h-[1.5px] w-4 rounded bg-text"
                />
                <motion.span
                  animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                  transition={spring}
                  className="absolute bottom-0 left-0 h-[1.5px] w-4 rounded bg-text"
                />
              </span>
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
              transition={{ duration: 0.5, ease }}
              className="overflow-hidden lg:hidden"
            >
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }}
                className="flex flex-col border-t border-line px-4 pt-3 pb-2"
              >
                {nav.map((item) => (
                  <motion.li
                    key={item.href}
                    variants={{ hidden: { y: 16, opacity: 0 }, show: { y: 0, opacity: 1 } }}
                    transition={{ duration: 0.5, ease }}
                  >
                    <Link href={item.href} className="block py-3 text-2xl font-medium tracking-tight" onClick={() => setOpen(false)}>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="px-4 pb-4">
                <a href={site.links.bookCall} className="btn btn-accent w-full" target="_blank" rel="noopener noreferrer">
                  Book a call
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.header>
  );
}
