"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Hydration-safe `prefers-reduced-motion` hook.
 *
 * Motion's own `useReducedMotion` reads the media query during the very first
 * client render, which makes server-rendered markup differ from the hydrated
 * tree when a visitor has reduced motion enabled. `useSyncExternalStore` uses
 * the server snapshot (`false`) while hydrating and switches to the real value
 * immediately afterwards, so nothing mismatches.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
