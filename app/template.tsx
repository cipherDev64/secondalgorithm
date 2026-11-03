"use client";

import { motion } from "motion/react";
import { ease } from "@/components/Motion";

// Soft rise-in on every route change.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ y: 16 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease }}>
      {children}
    </motion.div>
  );
}
