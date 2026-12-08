"use client"

import { useEffect, useRef, useState } from "react"
import { useHoverEnabled } from "@/lib/use-media-query"

const roles = [
  { label: "AI Engineer", phonetic: "/ˌeɪ ˈaɪ ˌɛndʒɪˈnɪər/" },
  { label: "Full-Stack Developer", phonetic: "/fʊl stæk dɪˈvɛləpər/" },
]

// Deletes back to the longest shared prefix with the goal, then types forward. Because it always works from the current text,
// leaving the word mid-swap just reverses from wherever it got to.
function useSwap(from: string, to: string, active: boolean, enabled: boolean): string {
  const [text, setText] = useState(from)
  const current = useRef(from)
  useEffect(() => {
    if (!enabled) return
    const goal = active ? to : from
    let timer = 0
    const step = () => {
      const cur = current.current
      if (cur === goal) return
      const typing = goal.startsWith(cur)
      current.current = typing ? goal.slice(0, cur.length + 1) : cur.slice(0, -1)
      setText(current.current)
      timer = window.setTimeout(step, typing ? 50 : 30)
    }
    timer = window.setTimeout(step, 30)
    return () => window.clearTimeout(timer)
  }, [active, enabled, from, to])
  return enabled ? text : from
}

function Role({ label, phonetic, enabled }: { label: string; phonetic: string; enabled: boolean }) {
  // Hover and focus are tracked apart so leaving with the pointer doesn't undo a swap the keyboard still holds.
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const text = useSwap(label, phonetic, hovered || focused, enabled)
  return (
    <span
      className="role-swap"
      tabIndex={enabled ? 0 : undefined}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {/* The real text, for assistive tech; the typed copy below is only decoration. */}
      <span className="sr-only">{label}</span>
      {/* Both strings are in the markup so CSS alone reserves the longer width where the swap runs: no jump after hydration. */}
      <span className="role-sizer" aria-hidden="true">
        <span className="role-short">{label}</span>
        <span className="role-long">{phonetic.length > label.length ? phonetic : label}</span>
      </span>
      <span className="role-text" aria-hidden="true">
        {text}
      </span>
    </span>
  )
}

export default function RoleSwap() {
  const enabled = useHoverEnabled()
  return (
    <div className="role-line">
      {roles.map((r) => (
        <Role key={r.label} {...r} enabled={enabled} />
      ))}
    </div>
  )
}
