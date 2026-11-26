"use client";

import type { ReactNode } from "react";

// A card whose soft highlight follows the pointer (see .spot in globals.css).
export function Spot({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={`spot ${className}`}
    >
      {children}
    </div>
  );
}
