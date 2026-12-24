import { useSyncExternalStore } from "react";

/** Hash routing for the one-page preview: /courses/spoken-english becomes #courses-spoken-english. */
export const toHash = (path: string) => (path === "/" ? "home" : path.slice(1).replace(/\//g, "-"));

export const nav = { query: "", known: new Map<string, string>() };

const read = () => nav.known.get(location.hash.slice(1)) ?? (location.hash && location.hash !== "#main" ? "/404" : "/");
let current = "/";
const listeners = new Set<() => void>();

export function start(paths: string[]) {
  paths.forEach((p) => nav.known.set(toHash(p), p));
  current = read();
  window.addEventListener("hashchange", () => {
    if (location.hash === "#main") return;
    current = read();
    listeners.forEach((l) => l());
    window.scrollTo({ top: 0, behavior: "instant" });
  });
}

export const usePath = () =>
  useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => current);
