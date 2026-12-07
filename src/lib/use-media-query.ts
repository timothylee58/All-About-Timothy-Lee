"use client"

import { useSyncExternalStore } from "react"

// Server and hydration render `false`, so effects that depend on this stay off until the client knows the real answer.
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query)
      mq.addEventListener("change", onChange)
      return () => mq.removeEventListener("change", onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

// 760px matches the breakpoint the mission/classic layouts already switch at.
const MOTION = "(min-width: 760px) and (prefers-reduced-motion: no-preference)"
const POINTER = "(hover: hover) and (pointer: fine)"

/** Scroll- and layout-driven effects: wide screens, and only when the visitor hasn't asked for less motion. */
export const useMotionEnabled = () => useMediaQuery(MOTION)

/** Cursor-driven effects: motion is allowed and there is a real hovering pointer. */
export function useHoverEnabled(): boolean {
  const motion = useMotionEnabled()
  const pointer = useMediaQuery(POINTER)
  return motion && pointer
}

/** Current viewport height in px (800 on the server and during hydration). */
export function useViewportHeight(): number {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("resize", onChange)
      return () => window.removeEventListener("resize", onChange)
    },
    () => window.innerHeight,
    () => 800,
  )
}
