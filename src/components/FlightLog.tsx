"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { useMotionValueEvent, useScroll, useTransform } from "framer-motion"
import type { ContributionDay } from "@/components/ui/contribution-skyline"
import { useMotionEnabled, useViewportHeight } from "@/lib/use-media-query"

// Below this window height the pinned card can't fit with its header and legend, so the page scrolls it normally.
const MIN_PINNED_VIEWPORT = 560

const Skyline = dynamic(() => import("@/components/ui/contribution-skyline"), { ssr: false })

// `scrub` is only for the classic page, where the window scrolls. The mission recap shows this same component inside a panel
// that scrolls on its own, so there it must stay a plain, self-contained card.
export default function FlightLog({ days, scrub: scrubWanted = false }: { days: ContributionDay[] | null; scrub?: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const viewport = useViewportHeight()
  // Pinning only makes sense where the whole card fits under the sticky offset; on a short window it scrolls normally.
  const scrub = useMotionEnabled() && scrubWanted && viewport >= MIN_PINNED_VIEWPORT
  const [progress, setProgress] = useState(0)
  // The track is tall and the skyline sticks inside it, so scrolling through the track plays the flat-to-3D morph.
  const { scrollYProgress } = useScroll({ target: root, offset: ["start 96px", "end end"] })
  const morph = useTransform(scrollYProgress, [0.04, 0.55], [0, 1], { clamp: true })
  const quantise = (v: number) => Math.round(v * 200) / 200
  useMotionValueEvent(morph, "change", (v) => {
    if (scrub) setProgress(quantise(v))
  })
  // When scrubbing switches on (a window resize, say) pick up the current position without waiting for the next scroll event.
  useEffect(() => {
    if (!scrub) return
    const id = requestAnimationFrame(() => setProgress(quantise(morph.get())))
    return () => cancelAnimationFrame(id)
  }, [scrub, morph])

  useEffect(() => {
    if (!root.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: "200px" },
    )
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={root} className="flight-log" data-scrub={scrub}>
      <div className="flight-sticky">
        {visible ? (
          <Skyline
            data={days ?? undefined}
            title={days ? undefined : "Contribution Skyline · sample data"}
            endDate={days ? undefined : "2017-11-08"}
            palette="grape"
            progress={scrub ? progress : undefined}
            // The card is pinned at 6rem: leave room for its header and footer rows so the whole card fits on screen.
            maxHeight={scrub ? Math.max(160, Math.min(620, viewport - 300)) : undefined}
          />
        ) : (
          <p>{days ? "GitHub contribution calendar" : "Contribution Skyline · sample data"}</p>
        )}
      </div>
    </div>
  )
}
