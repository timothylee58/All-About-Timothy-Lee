"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { useMotionValueEvent, useScroll, useTransform } from "framer-motion"
import type { ContributionDay } from "@/components/ui/contribution-skyline"
import { useMotionEnabled } from "@/lib/use-media-query"

const Skyline = dynamic(() => import("@/components/ui/contribution-skyline"), { ssr: false })

export default function FlightLog({ days }: { days: ContributionDay[] | null }) {
  const root = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const scrub = useMotionEnabled()
  const [progress, setProgress] = useState(0)
  // The track is tall and the skyline sticks inside it, so scrolling through the track plays the flat-to-3D morph.
  const { scrollYProgress } = useScroll({ target: root, offset: ["start 96px", "end end"] })
  const morph = useTransform(scrollYProgress, [0.04, 0.55], [0, 1], { clamp: true })
  useMotionValueEvent(morph, "change", (v) => setProgress(Math.round(v * 200) / 200))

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
          />
        ) : (
          <p>{days ? "GitHub contribution calendar" : "Contribution Skyline · sample data"}</p>
        )}
      </div>
    </div>
  )
}
