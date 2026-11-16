"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Current year, read in the browser so the static page never shows a stale
 * year between deploys. Falls back to the build year in the prerendered HTML.
 */
const BUILD_YEAR = 2026;

export default function Year() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  );
  return <>{year}</>;
}
