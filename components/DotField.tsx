"use client";

import { useEffect, useRef } from "react";

// The "system you won't notice": a quiet grid of dots that bends away from the pointer and warms to
// vermilion around it. Without a mouse, a slow ghost pointer wanders so the field still breathes.
// Only animates while on screen; reduced-motion users get one still frame.
export function DotField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const GAP = 26;
    const R = 190;

    let w = 0;
    let h = 0;
    let dots: { x: number; y: number }[] = [];
    let raf = 0;
    let running = false;
    let t = 0;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, live: false };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      const ox = (w % GAP) / 2;
      const oy = (h % GAP) / 2;
      for (let y = oy; y < h; y += GAP) for (let x = ox; x < w; x += GAP) dots.push({ x, y });
      if (!running) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // Ghost pointer on touch screens, or before the mouse has moved.
      if (!pointer.live && !reduce) {
        pointer.tx = w * (0.5 + 0.32 * Math.sin(t * 0.00023));
        pointer.ty = h * (0.55 + 0.25 * Math.sin(t * 0.00037 + 1.3));
      }
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;

      ctx.fillStyle = "rgba(255,252,247,0.13)";
      ctx.beginPath();
      const hot: [number, number, number][] = [];
      for (const d of dots) {
        const dx = d.x - pointer.x;
        const dy = d.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        // A faint travelling wave so the field is never fully still.
        const wave = reduce ? 0 : Math.sin(d.x * 0.012 + d.y * 0.008 - t * 0.0012) * 0.6;
        if (dist < R) {
          const f = (1 - dist / R) ** 2;
          const push = f * 16;
          const nx = d.x + (dx / (dist || 1)) * push;
          const ny = d.y + (dy / (dist || 1)) * push + wave;
          hot.push([nx, ny, f]);
        } else {
          ctx.rect(d.x - 0.75, d.y - 0.75 + wave, 1.5, 1.5);
        }
      }
      ctx.fill();
      for (const [x, y, f] of hot) {
        const s = 1.5 + f * 2.2;
        ctx.fillStyle = `rgba(255,90,54,${0.25 + f * 0.75})`;
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }
    };

    const loop = (now: number) => {
      t = now;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      if (!fine) return;
      const r = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
      pointer.live = true;
    };
    const onLeave = () => {
      pointer.live = false;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    resize();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
