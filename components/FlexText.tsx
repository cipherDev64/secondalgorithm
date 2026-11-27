"use client";

import { useEffect, useRef } from "react";

type Tag = "h1" | "h2" | "p" | "div";

// Display text set in the variable grotesque, split into letters. Letters near the pointer swell
// toward the heaviest weight and narrow at the same time, so the line keeps roughly its width and
// barely reflows. On load a soft wave runs through once. Touch screens get the static type.
//
// - `em` words are always set heavy (the emphasis device that replaces italics).
// - Sentences from `dimFrom` onward are set in the dim grey.
// - `rise` adds the CSS word-rise on load. `glyphs` draws letters from a data attribute, for
//   decorative wordmarks that shouldn't be read out or contrast-checked.
// - `glow` tints swollen letters vermilion.
export function FlexText({
  text,
  as = "h1",
  id,
  className,
  em = [],
  dimFrom,
  base = 300,
  peak = 800,
  radius = 200,
  rise = true,
  glyphs = false,
  glow = false,
  sweep = true,
  sweepDelay = 1100,
}: {
  text: string;
  as?: Tag;
  id?: string;
  className?: string;
  em?: string[];
  dimFrom?: number;
  base?: number;
  peak?: number;
  radius?: number;
  rise?: boolean;
  glyphs?: boolean;
  glow?: boolean;
  sweep?: boolean;
  sweepDelay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    // Pointer-driven, so it only runs where there is a hovering pointer. On touch screens the wave
    // would also re-wrap the narrow headline mid-load and shove the page about.
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-fx]"));
    if (!letters.length) return;
    const t = new Float32Array(letters.length);
    let px = -1e5;
    let py = -1e5;
    let frame = 0;
    let sweepStart = -1;
    // Idle unless the text is on screen and something is near it: scrolling elsewhere costs nothing.
    let onScreen = false;
    let resting = true;
    const written = new Int16Array(letters.length);

    const tick = (now: number) => {
      frame = 0;
      const box = root.getBoundingClientRect();
      // During the intro wave, a virtual pointer glides across the middle of the text.
      let x = px;
      let y = py;
      if (sweepStart > 0) {
        const k = (now - sweepStart) / 1700;
        if (k >= 1) sweepStart = -1;
        else if (k >= 0) {
          x = box.left - radius + (box.width + radius * 2) * k;
          y = box.top + box.height / 2;
        }
      }
      const near = x > box.left - radius && x < box.right + radius && y > box.top - radius && y < box.bottom + radius;
      if (!near && resting && sweepStart < 0) return;
      let moving = sweepStart > 0;
      for (let i = 0; i < letters.length; i++) {
        let target = 0;
        if (near) {
          const r = letters[i].getBoundingClientRect();
          const d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y);
          target = d < radius ? (Math.cos((d / radius) * Math.PI) + 1) / 2 : 0;
        }
        const next = t[i] + (target - t[i]) * 0.16;
        if (Math.abs(next - t[i]) > 0.002) moving = true;
        t[i] = Math.abs(next) < 0.002 ? 0 : next;
      }
      resting = true;
      for (let i = 0; i < letters.length; i++) {
        const v = t[i];
        const key = Math.round(v * 200);
        if (key) resting = false;
        if (key === written[i]) continue; // only touch letters whose look actually changed
        written[i] = key;
        const s = letters[i].style;
        s.fontVariationSettings = v ? `"wght" ${Math.round(base + (peak - base) * v)}, "wdth" ${Math.round(100 - 22 * v)}` : "";
        if (glow) s.color = v > 0.02 ? `color-mix(in srgb, var(--vermilion) ${Math.round(v * 100)}%, currentColor)` : "";
      }
      if (moving) frame = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!frame && (onScreen || !resting)) frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      kick();
    };
    const leave = () => {
      px = py = -1e5;
      kick();
    };
    // The intro wave runs the first time the text comes into view.
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      if (!sweep) return;
      sweepStart = performance.now() + sweepDelay;
      onScreen = true;
      kick();
    });
    seen.observe(root);
    const vis = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
    });
    vis.observe(root);

    // Pin every word to its resting width, so swollen or narrowed letters can never change where
    // the lines break (otherwise a word near the end of a line hops up and down as the cursor moves).
    const words = Array.from(root.querySelectorAll<HTMLElement>("[data-word]"));
    const pin = () => {
      letters.forEach((l, i) => {
        l.style.fontVariationSettings = "";
        if (glow) l.style.color = "";
        written[i] = 0;
        t[i] = 0;
      });
      words.forEach((w) => (w.style.width = ""));
      const widths = words.map((w) => w.getBoundingClientRect().width);
      words.forEach((w, i) => (w.style.width = `${widths[i]}px`));
    };
    pin();
    document.fonts?.ready.then(pin);
    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(pin, 150);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", kick, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      vis.disconnect();
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", kick);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [base, peak, radius, glow, sweep, sweepDelay]);

  const sentences = text.match(/[^.!?]+[.!?]?/g)?.map((s) => s.trim()) ?? [text];
  let wi = 0;
  const Tag = as as "h1";

  return (
    <Tag ref={ref as React.Ref<HTMLHeadingElement>} id={id} className={className} aria-label={glyphs ? undefined : text} aria-hidden={glyphs || undefined}>
      {sentences.map((sentence, si) => (
        <span key={si} aria-hidden="true" className={`block ${dimFrom !== undefined && si >= dimFrom ? "text-dim" : ""}`}>
          {sentence.split(" ").map((word, k, all) => {
            const n = wi++;
            const heavy = em.includes(word);
            const letters = word.split("").map((ch, li) =>
              glyphs ? (
                <span key={li} data-fx={heavy ? undefined : ""} data-glyph={ch} />
              ) : (
                <span key={li} data-fx={heavy ? undefined : ""}>
                  {ch}
                </span>
              ),
            );
            const body = (
              <span data-word="" className={`inline-block whitespace-nowrap ${heavy ? "em" : ""}`}>
                {letters}
              </span>
            );
            return (
              <span key={k}>
                {rise ? (
                  <span className="rise-mask">
                    <span className="rise-word" style={{ "--i": n } as React.CSSProperties}>
                      {body}
                    </span>
                  </span>
                ) : (
                  body
                )}
                {k < all.length - 1 ? " " : ""}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
