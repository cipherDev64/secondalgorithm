"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

const COLS = 13;
const ROWS = 9;
const ALPHABET = "ABCDEFGHIJKLMNOPRSTUVWY";

type Placed = { word: string; r: number; c: number; down: boolean };

// Small seeded generator, so the grid comes out the same on the server and in the browser.
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The longest word of each phrase is hidden in the grid, across or down.
function build(phrases: string[]) {
  const rand = rng(11);
  const grid: string[][] = Array.from({ length: ROWS }, () => Array(COLS).fill(""));
  const words = phrases.map((p) =>
    p
      .split(" ")
      .reduce((a, b) => (b.length > a.length ? b : a))
      .toUpperCase()
      .replace(/[^A-Z]/g, ""),
  );
  const placed: Placed[] = [];
  const order = words.map((w, i) => i).sort((a, b) => words[b].length - words[a].length);
  for (const i of order) {
    const word = words[i];
    for (let attempt = 0; attempt < 600; attempt++) {
      const down = word.length <= ROWS && rand() < 0.35;
      const r = Math.floor(rand() * (down ? ROWS - word.length + 1 : ROWS));
      const c = Math.floor(rand() * (down ? COLS : COLS - word.length + 1));
      const fits = [...word].every((ch, k) => {
        const cell = grid[down ? r + k : r][down ? c : c + k];
        return cell === "" || cell === ch;
      });
      if (!fits) continue;
      [...word].forEach((ch, k) => (grid[down ? r + k : r][down ? c : c + k] = ch));
      placed[i] = { word, r, c, down };
      break;
    }
  }
  for (const row of grid) for (let c = 0; c < COLS; c++) if (!row[c]) row[c] = ALPHABET[Math.floor(rand() * ALPHABET.length)];
  return { grid, placed };
}

// The studio in brief, as a word search: one outline glides from word to word while the phrase it
// belongs to lights up beside it. Hover a phrase to jump straight to its word.
export function WordSearch({ phrases }: { phrases: string[] }) {
  const { grid, placed } = useMemo(() => build(phrases), [phrases]);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const [active, setActive] = useState(0);
  const [found, setFound] = useState<Set<number>>(() => new Set([0]));
  const [paused, setPaused] = useState(false);

  useEffect(() => setFound((f) => (f.has(active) ? f : new Set(f).add(active))), [active]);

  useEffect(() => {
    if (!inView || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % phrases.length), 2200);
    return () => window.clearInterval(id);
  }, [inView, paused, phrases.length]);

  const cellState = (r: number, c: number) => {
    let state = 0;
    placed.forEach((p, i) => {
      if (!p) return;
      const k = p.down ? r - p.r : c - p.c;
      const on = p.down ? c === p.c && k >= 0 && k < p.word.length : r === p.r && k >= 0 && k < p.word.length;
      if (!on) return;
      if (i === active) state = 2;
      else if (found.has(i) && state < 1) state = 1;
    });
    return state;
  };

  const p = placed[active];

  return (
    <section ref={ref} aria-label="The studio in brief" className="frame py-24 md:py-36">
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
        <ol onMouseLeave={() => setPaused(false)} className="order-2 lg:order-1">
          {phrases.map((phrase, i) => (
            <li
              key={phrase}
              onMouseEnter={() => {
                setPaused(true);
                setActive(i);
              }}
              className="grid cursor-default grid-cols-[2.5rem_1fr] items-baseline border-b hairline py-4 first:border-t"
            >
              <span className={`label transition-colors duration-500 ${i === active ? "text-vermilion" : "text-dim"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={`t-sm transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  i === active ? "translate-x-2 text-text" : "text-dim"
                }`}
              >
                {phrase}
              </span>
            </li>
          ))}
        </ol>

        <div aria-hidden="true" className="relative order-1 select-none lg:order-2">
          <div className="relative grid" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
            {grid.flatMap((row, r) =>
              row.map((ch, c) => {
                const s = cellState(r, c);
                return (
                  <span
                    key={`${r}-${c}`}
                    data-glyph={ch}
                    className={`grid aspect-square place-items-center text-[clamp(0.8rem,0.55rem+1vw,1.35rem)] transition-colors duration-500 ${
                      s === 2 ? "display font-bold text-text" : s === 1 ? "font-medium text-[#77736d]" : "text-[#3d3b38]"
                    }`}
                  />
                );
              }),
            )}
            {p && (
              <motion.span
                initial={false}
                animate={{
                  left: `${(p.c / COLS) * 100}%`,
                  top: `${(p.r / ROWS) * 100}%`,
                  width: `${((p.down ? 1 : p.word.length) / COLS) * 100}%`,
                  height: `${((p.down ? p.word.length : 1) / ROWS) * 100}%`,
                }}
                transition={{ type: "spring", stiffness: 140, damping: 20, mass: 0.9 }}
                className="pointer-events-none absolute rounded-full border-[1.5px] border-vermilion bg-vermilion/10 shadow-[0_0_40px_-8px_rgba(255,90,54,0.6)]"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
