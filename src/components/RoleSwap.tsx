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
  const [active, setActive] = useState(false)
  const text = useSwap(label, phonetic, active, enabled)
  return (
    <span
      className="role-swap"
      tabIndex={enabled ? 0 : undefined}
      aria-label={label}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      {/* The sizer holds the width of the longer string so the line doesn't jump while typing. */}
      <span className="role-sizer" aria-hidden="true">
        {enabled && phonetic.length > label.length ? phonetic : label}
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
