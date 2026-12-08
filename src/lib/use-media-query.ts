"use client"

import { useCallback, useSyncExternalStore } from "react"

// Server and hydration render `false`, so effects that depend on this stay off until the client knows the real answer.
export function useMediaQuery(query: string): boolean {
  // A new subscribe function on every render makes useSyncExternalStore unsubscribe and resubscribe on every commit.
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query)
      mq.addEventListener("change", onChange)
      return () => mq.removeEventListener("change", onChange)
    },
    [query],
  )
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)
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

const subscribeResize = (onChange: () => void) => {
  window.addEventListener("resize", onChange)
  return () => window.removeEventListener("resize", onChange)
}

/** Current viewport height in px (800 on the server and during hydration). */
export function useViewportHeight(): number {
  return useSyncExternalStore(subscribeResize, () => window.innerHeight, () => 800)
}
