"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const give = { stiffness: 170, damping: 18, mass: 0.6 };

// Leans toward the pointer in 3D. Children lifted with the `z-lift-*` classes float at their own depth.
export function Tilt({ children, className = "", max = 9 }: { children: ReactNode; className?: string; max?: number }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, give);
  const rotateY = useSpring(y, give);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect();
    y.set(((e.clientX - b.left) / b.width - 0.5) * 2 * max);
    x.set(-((e.clientY - b.top) / b.height - 0.5) * 2 * max);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };
  return (
    // The outer box takes the pointer and never moves, so the tilt can't slide out from under the cursor.
    <div onPointerMove={move} onPointerLeave={leave} className={`[perspective:1000px] ${className}`}>
      <motion.div style={{ rotateX, rotateY }} className="h-full [transform-style:preserve-3d]">
        {children}
      </motion.div>
    </div>
  );
}
