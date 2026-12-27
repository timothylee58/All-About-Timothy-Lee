"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import type { ContributionDay } from "@/components/ui/contribution-skyline"

const Skyline = dynamic(() => import("@/components/ui/contribution-skyline"), { ssr: false })

export default function ContributionLog({ days }: { days: ContributionDay[] | null }) {
  const root = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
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
    <div ref={root} className="mk-contributions">
      {visible ? (
        <Skyline
          data={days ?? undefined}
          title={days ? undefined : "Contribution Skyline · sample data"}
          endDate={days ? undefined : "2017-11-08"}
          palette="github"
        />
      ) : (
        <p>{days ? "GitHub contribution calendar" : "Contribution Skyline · sample data"}</p>
      )}
    </div>
  )
}
