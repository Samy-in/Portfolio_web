"use client";

import { useSyncExternalStore } from "react";

/**
 * One governing clock. Every animated element on this page is phase-locked to
 * this tick; nothing animates off-clock. Single interval, single subscriber
 * list, so adding rows costs no extra timers.
 */

export const TICK_MS = 120;

let tick = 0;
let timer: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<() => void>();

function start() {
  if (timer !== null) return;
  timer = setInterval(() => {
    tick += 1;
    for (const l of listeners) l();
  }, TICK_MS);
}

function stop() {
  if (timer === null) return;
  clearInterval(timer);
  timer = null;
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  start();
  return () => {
    listeners.delete(onChange);
    if (listeners.size === 0) stop();
  };
}

const serverTick = () => 0;

/** Ticks since the clock started. Re-renders the caller every TICK_MS. */
export function useTick() {
  return useSyncExternalStore(subscribe, () => tick, serverTick);
}

/**
 * Ticks, sampled every `every` ticks. Use this for anything that does not need
 * the full 120ms resolution, so a slow readout does not re-render 8x a second.
 */
export function useSlowTick(every: number) {
  // Own getSnapshot so React can bail out on the unchanged ticks between beats.
  return useSyncExternalStore(
    subscribe,
    () => Math.floor(tick / every),
    serverTick,
  );
}

/** Read the tick without subscribing. For event handlers that phase-lock. */
export function currentTick() {
  return tick;
}
