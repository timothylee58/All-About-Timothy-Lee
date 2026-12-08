"use client"

import { useSyncExternalStore } from "react"

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true })
  return () => window.removeEventListener("scroll", onChange)
}

/** True once the page has scrolled past `threshold` px. The snapshot is a boolean, so it only re-renders when the answer flips. */
export function useScrolled(threshold = 2): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > threshold,
    () => false,
  )
}
