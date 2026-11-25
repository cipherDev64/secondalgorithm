"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { useRef, useState } from "react";
import { ui } from "@/content/pages";
import type { Service } from "@/content/services";

// The seven services as a typographic index. On a mouse, hovering a row floats that service's photo
// beside the cursor; it trails on a spring and leans with the pointer's speed. Rows dim except the
// one you're on. On touch, each row simply links through.
export function ServiceIndex({ services }: { services: Service[] }) {
  const [active, setActive] = useState<number | null>(null);
  const box = useRef<HTMLUListElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 24, mass: 0.6 });
  const y = useSpring(my, { stiffness: 220, damping: 24, mass: 0.6 });
  const vx = useVelocity(x);
  const rotate = useTransform(vx, [-1500, 1500], [-10, 10], { clamp: true });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !box.current) return;
    const r = box.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <ul
      ref={box}
      onPointerMove={onMove}
      onPointerLeave={() => setActive(null)}
      className="relative border-t hairline"
    >
      {services.map((s, i) => (
        <li key={s.slug} className="border-b hairline">
          <Link
            href={`/services/${s.slug}`}
            data-cursor={ui.cursorView}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            className={`group relative grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-2 py-7 transition-opacity duration-500 md:grid-cols-[4rem_1fr_minmax(0,22rem)] md:py-9 ${
              active !== null && active !== i ? "md:opacity-40" : ""
            }`}
          >
            <span className="label text-dim">{String(i + 1).padStart(2, "0")}</span>
            <span className="t-md transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
              {s.name.split(" & ").map((part, k, all) => (
                <span key={k}>
                  {part}
                  {k < all.length - 1 && <span className="italic text-soft"> &amp; </span>}
                </span>
              ))}
            </span>
            <span className="col-start-2 text-soft md:col-start-3 md:text-right">{s.oneLiner}</span>
            <span
              aria-hidden="true"
              className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-vermilion transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
            />
          </Link>
        </li>
      ))}

      <motion.div
        aria-hidden="true"
        style={{ x, y, rotate }}
        className="pointer-events-none absolute top-0 left-0 z-10 hidden md:block"
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="relative -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[12px]"
              style={{ width: 300, height: 200 }}
            >
              {services.map((s, i) => (
                <motion.div
                  key={s.slug}
                  initial={false}
                  animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.15 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image src={s.image.src} alt="" fill sizes="300px" className="object-cover" />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </ul>
  );
}
