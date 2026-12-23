"use client";

import { useSyncExternalStore } from "react";

// Must match the .hero-pin media query in globals.css.
const QUERY = "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";
const subscribe = (l: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", l);
  return () => mq.removeEventListener("change", l);
};
export const useHeroPinned = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
