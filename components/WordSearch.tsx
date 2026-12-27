"use client";

import { VStack } from "@astryxdesign/core/Stack";
import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { sections } from "@/content/home";
import { Icon } from "./Icons";
import { SectionHead } from "./SectionHead";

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

// The studio in brief, as a word search. Tap, hover or tab to a phrase and an outline fades in round its
// word in the grid. Words you have found stay highlighted.
export function WordSearch({ phrases }: { phrases: string[] }) {
  const { grid, placed } = useMemo(() => build(phrases), [phrases]);
  const [active, setActive] = useState(0);
  const [found, setFound] = useState<Set<number>>(() => new Set([0]));

  useEffect(() => setFound((f) => (f.has(active) ? f : new Set(f).add(active))), [active]);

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
    <section aria-labelledby="brief-heading" className="frame py-16 md:py-28">
      <SectionHead id="brief-heading" {...sections.brief} />
      <VStack as="article" className="mt-10 gap-8 rounded-panel bg-card p-5 shadow-soft md:mt-14 md:p-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
        <ol className="order-2 lg:order-1">
          {phrases.map((phrase, i) => (
            <li key={phrase} className="border-b hairline last:border-b-0">
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className="flex min-h-12 w-full items-center gap-4 py-3 text-left"
              >
                <span
                  aria-hidden="true"
                  className={`grid size-6 shrink-0 place-items-center rounded-full transition-colors duration-200 ${
                    i === active ? "bg-vermilion text-ink" : found.has(i) ? "bg-text text-card" : "bg-card-hi text-transparent"
                  }`}
                >
                  <Icon name="check" className="size-3.5" />
                </span>
                <span className={`t-sm transition-colors duration-200 ${i === active ? "text-text" : "text-dim"}`}>{phrase}</span>
              </button>
            </li>
          ))}
        </ol>

        <figure aria-hidden="true" className="relative order-1 grid grid-cols-13 rounded-tile bg-sun p-3 select-none sm:p-5 lg:order-2">
          {grid.flatMap((row, r) =>
            row.map((ch, c) => {
              const s = cellState(r, c);
              return (
                <span
                  key={`${r}-${c}`}
                  data-glyph={ch}
                  className={`relative z-10 grid aspect-square place-items-center font-display text-sm transition-colors duration-200 sm:text-xl ${
                    s === 2 ? "font-extrabold text-ink" : s === 1 ? "font-bold text-ink" : "text-soft"
                  }`}
                />
              );
            }),
          )}
          {p && (
            <motion.span
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                gridColumn: `${p.c + 1} / span ${p.down ? 1 : p.word.length}`,
                gridRow: `${p.r + 1} / span ${p.down ? p.word.length : 1}`,
              }}
              className="pointer-events-none absolute inset-0 rounded-full bg-vermilion"
            />
          )}
        </figure>
      </VStack>
    </section>
  );
}
