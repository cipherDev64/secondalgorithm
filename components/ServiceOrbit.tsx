"use client";

import Link from "next/link";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ui } from "@/content/pages";
import type { Service } from "@/content/services";
import { Icon } from "./Icons";
import { Logo } from "./Logo";
import { ease } from "./Motion";

const pad = (n: number) => String(n).padStart(2, "0");

// Services as a list beside a slowly turning orbit: the studio in the middle, one node per service.
// The row you hover (or the one passing the middle of the screen) lights its node, and a pulse runs
// out along the spoke to it.
export function ServiceOrbit({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const hovering = useRef(false);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const orbit = useRef<HTMLDivElement>(null);
  const orbitInView = useInView(orbit);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (hovering.current) return;
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  const n = services.length;
  const node = (i: number) => {
    const a = ((-90 + (i * 360) / n) * Math.PI) / 180;
    return { x: 50 + 39 * Math.cos(a), y: 50 + 39 * Math.sin(a) };
  };
  const s = services[active];

  return (
    <div className="grid gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
      <ul
        onMouseLeave={() => (hovering.current = false)}
        className="border-t hairline"
      >
        {services.map((svc, i) => (
          <li
            key={svc.slug}
            ref={(el) => {
              rows.current[i] = el;
            }}
            data-i={i}
            onMouseEnter={() => {
              hovering.current = true;
              setActive(i);
            }}
            className="border-b hairline"
          >
            <Link
              href={`/services/${svc.slug}`}
              onFocus={() => setActive(i)}
              data-cursor={ui.cursorView}
              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 py-6 md:gap-7 md:py-7"
            >
              <span
                className={`grid size-11 place-items-center rounded-full border transition-colors duration-500 md:size-12 ${
                  i === active ? "border-vermilion bg-vermilion text-on-accent" : "hairline bg-card text-soft"
                }`}
              >
                <Icon name={svc.icon} className="size-5" />
              </span>
              <span className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
                <span className="label text-dim">{pad(i + 1)}</span>
                <span className="t-sm mt-1 block">{svc.name}</span>
                <span className="mt-1.5 block text-soft">{svc.oneLiner}</span>
              </span>
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-full border hairline transition-[background-color,border-color,color] duration-500 group-hover:border-text group-hover:bg-text group-hover:text-[#0b0b0c]"
              >
                <span className="arrow arrow-ne">↗</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div ref={orbit} aria-hidden="true" className="hidden lg:block">
        <div className="sticky top-32">
          <div className="relative mx-auto aspect-square w-full max-w-[500px]">
            <div className="orbit-spin absolute inset-0">
              <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible">
                <circle cx="50" cy="50" r="39" fill="none" stroke="#2a2a2e" strokeWidth="0.25" strokeDasharray="0.8 1.2" />
                <circle cx="50" cy="50" r="24" fill="none" stroke="#2a2a2e" strokeWidth="0.2" />
                {services.map((svc, i) => {
                  const p = node(i);
                  const on = i === active;
                  return (
                    <g key={svc.slug}>
                      <line x1="50" y1="50" x2={p.x} y2={p.y} stroke={on ? "#ff5a36" : "#2a2a2e"} strokeWidth={on ? 0.35 : 0.2} style={{ transition: "stroke 500ms" }} />
                      {on && orbitInView && (
                        <motion.circle
                          r="0.9"
                          fill="#ff5a36"
                          initial={{ cx: 50, cy: 50, opacity: 0 }}
                          animate={{ cx: [50, p.x], cy: [50, p.y], opacity: [0, 1, 0] }}
                          transition={{ duration: 1.3, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.2 }}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
              {services.map((svc, i) => {
                const p = node(i);
                const on = i === active;
                return (
                  <div
                    key={svc.slug}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  >
                    <div className="orbit-unspin">
                      <motion.div
                        onMouseEnter={() => setActive(i)}
                        animate={{ scale: on ? 1.18 : 1 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className={`grid size-14 place-items-center rounded-full border transition-colors duration-500 ${
                          on ? "border-vermilion bg-vermilion text-on-accent shadow-[0_0_50px_-6px_rgba(255,90,54,0.7)]" : "hairline bg-card text-soft"
                        }`}
                      >
                        <Icon name={svc.icon} className="size-5" />
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="absolute top-1/2 left-1/2 grid size-[30%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border hairline bg-base">
              <Logo size={56} />
            </div>
          </div>
          <div className="mx-auto mt-6 min-h-[4.5rem] max-w-[420px] text-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
                transition={{ duration: 0.4, ease }}
              >
                <p className="label text-vermilion">{pad(active + 1)} / {pad(n)}</p>
                <p className="display mt-2 text-xl font-semibold tracking-[-0.02em]">{s.name}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
