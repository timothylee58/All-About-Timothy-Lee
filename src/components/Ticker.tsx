"use client"

import { useState } from "react"
import { RiPauseLine, RiPlayLine } from "@remixicon/react"
import { Button } from "@/components/base/buttons/button"
import { skillGroups } from "@/data/profile"

const items = [...new Set(skillGroups.flatMap((g) => g.items))]

// Two identical lanes; the track slides left by exactly one lane, so the loop is seamless. Moving text that runs for more than
// a few seconds needs a way to stop it, so there is a pause button as well as pause-on-hover.
export default function Ticker() {
  const [paused, setPaused] = useState(false)
  return (
    <div className="ticker-wrap" data-paused={paused}>
      <div className="ticker">
        <div className="ticker-track">
          <ul aria-label="Technology stack">
            {items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <ul aria-hidden="true">
            {items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <Button
        className="ticker-toggle"
        iconOnly
        variant="ghost"
        leadingIcon={paused ? RiPlayLine : RiPauseLine}
        aria-label={paused ? "Play technology ticker" : "Pause technology ticker"}
        onClick={() => setPaused((p) => !p)}
      />
    </div>
  )
}
