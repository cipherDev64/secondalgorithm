"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { scene, useStageOn } from "@/lib/scene";
import { ui } from "@/content/pages";

const KEY = "sa-3d";
const EVENT = "sa-3d-change";
const wants = () => {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
};
const watch = (l: () => void) => {
  window.addEventListener(EVENT, l);
  return () => window.removeEventListener(EVENT, l);
};
const useWanted = () => useSyncExternalStore(watch, wants, () => true);

// Only on machines that draw 3D in hardware. Software rendering would stutter, so those visitors, and
// anyone asking for less motion or less data, keep the flat page.
function capable() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return false;
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|software|basic render/i.test(name);
}

// The canvas behind the homepage. Three.js is fetched only after the page has loaded and gone idle.
export function Stage3D() {
  const holder = useRef<HTMLDivElement>(null);
  const wanted = useWanted();
  const [failed, setFailed] = useState(false);
  const on = useStageOn();

  useEffect(() => {
    if (!wanted || failed || !holder.current || !capable()) return;
    const box = holder.current;
    const canvas = document.createElement("canvas");
    canvas.className = "block size-full";
    box.append(canvas);
    let gone = false;
    let stop: (() => void) | undefined;
    let idle = 0;

    const start = async () => {
      try {
        const { createStage } = await import("./three/stage");
        if (gone) return;
        const end = await createStage(canvas, () => setFailed(true));
        if (gone) return end();
        stop = end;
        scene.setOn(true);
      } catch (e) {
        console.warn("3D stage could not start, keeping the flat page.", e);
        if (!gone) setFailed(true);
      }
    };
    const soon = () => {
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(() => void start(), { timeout: 1500 });
      else idle = window.setTimeout(() => void start(), 300);
    };
    if (document.readyState === "complete") soon();
    else window.addEventListener("load", soon, { once: true });

    return () => {
      gone = true;
      window.removeEventListener("load", soon);
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      else clearTimeout(idle);
      scene.setOn(false);
      stop?.();
      canvas.remove();
    };
  }, [wanted, failed]);

  return (
    <div
      ref={holder}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[-1] h-lvh transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`}
    />
  );
}

// Lets anyone stop the moving background, and remembers the choice.
export function StageToggle({ className = "" }: { className?: string }) {
  const on = useStageOn();
  const wanted = useWanted();
  const [used, setUsed] = useState(false); // stay put while the stage reloads, so keyboard focus isn't lost
  // Nothing to switch on machines where the stage can't run.
  if (!on && wanted && !used) return null;
  return (
    <button
      type="button"
      onClick={() => {
        setUsed(true);
        try {
          localStorage.setItem(KEY, wanted ? "off" : "on");
        } catch {}
        window.dispatchEvent(new Event(EVENT));
      }}
      className={`link-soft label ${className}`}
    >
      {wanted ? ui.stageOff : ui.stageOn}
    </button>
  );
}
