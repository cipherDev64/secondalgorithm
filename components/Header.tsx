"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { Logo } from "./Logo";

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
    <header className="sticky top-0 z-50 border-b border-line bg-base/90 backdrop-blur-md">
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 rounded-full" aria-label={`${site.name}, home`}>
          <Logo size={36} priority />
          <span className="font-display text-xl tracking-tight">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7 text-[0.95rem] font-semibold">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline pb-1">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={site.links.bookCall} className="btn btn-accent !py-2.5" target="_blank" rel="noopener noreferrer">
            Book a call
          </a>
        </nav>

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

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-base lg:hidden">
        <nav aria-label="Mobile" className="container-x py-6">
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-3 font-display text-3xl" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={site.links.bookCall} className="btn btn-accent mt-6" target="_blank" rel="noopener noreferrer">
            Book a call
          </a>
        </nav>
      </div>
    </header>
  );
}
