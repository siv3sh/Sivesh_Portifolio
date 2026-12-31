import { useSyncExternalStore } from "react";

const openedAt = Date.now();
// Written into <html> by scripts/prerender.mjs.
const builtAt =
  typeof document === "undefined"
    ? openedAt
    : Number(document.documentElement.dataset.built) || openedAt;

const subscribe = () => () => {};

/**
 * Today's date, safe on a prebuilt page: the first render matches the build
 * date in the HTML, then it switches to the visitor's. Read it with the UTC getters.
 */
export function useNow() {
  return new Date(useSyncExternalStore(subscribe, () => openedAt, () => builtAt));
}
