"use client";

import { motion } from "motion/react";

// A hand-drawn arrow that sketches itself toward the buttons, with a short note beside it.
// Wide screens only; the same fact sits in the header strip and the contact section.
export function Scribble({ label, value }: { label: string; value: string }) {
  return (
    <div className="pointer-events-none absolute top-1/2 right-full mr-5 hidden w-52 -translate-y-1/2 flex-row-reverse items-center gap-3 text-right xl:flex">
      <svg aria-hidden="true" viewBox="0 0 90 60" className="w-16 shrink-0 -scale-x-100 text-vermilion" fill="none">
        <motion.path
          d="M4 50 C 22 56, 52 52, 66 34 C 76 21, 74 10, 64 8 C 54 6, 50 20, 62 26 C 72 31, 82 24, 86 16"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3, ease: "easeInOut", delay: 1.6 }}
        />
        <motion.path
          d="M4 50 L 12 42 M4 50 L 14 55"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 2.8 }}
        />
      </svg>
      <motion.p
        initial={{ opacity: 0, y: 6, rotate: 4 }}
        animate={{ opacity: 1, y: 0, rotate: 4 }}
        transition={{ duration: 0.6, delay: 2.4 }}
        className="text-[0.78rem] leading-snug text-soft"
      >
        <span className="label block text-vermilion">{label}</span>
        {value}
      </motion.p>
    </div>
  );
}
