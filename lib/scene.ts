"use client";

import { useSyncExternalStore } from "react";

// The small bit of state shared between the page and the 3D stage behind it. Three.js itself is never
// imported here, so using this module costs the page nothing.
let on = false; // the stage is drawing
let service = 0; // which service's object is on show
const listeners = new Set<() => void>();

export const scene = {
  get service() {
    return service;
  },
  setService(i: number) {
    service = i;
  },
  setOn(v: boolean) {
    if (on === v) return;
    on = v;
    listeners.forEach((l) => l());
  },
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

// True while the 3D stage is drawing. False on the server, before it loads, and wherever it can't or
// shouldn't run, so components keep their flat version by default.
export const useStageOn = () => useSyncExternalStore(subscribe, () => on, () => false);
