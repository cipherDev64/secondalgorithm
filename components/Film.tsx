"use client";

import { useEffect, useRef, useState } from "react";
import { Placeholder } from "./Placeholder";

// The services film. Loads only when near the viewport, and never autoplays for reduced-motion users.
export function Film({ src, label }: { src?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!src) return <Placeholder label={label} className="aspect-video w-full" />;

  return (
    <video
      ref={ref}
      className="aspect-video w-full rounded-[16px] border border-line bg-surface object-cover"
      src={load ? src : undefined}
      autoPlay={!reduced}
      controls={reduced}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
