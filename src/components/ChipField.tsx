"use client"

import { useRef, useState, type PointerEvent, type ReactNode } from "react"
import { motion } from "framer-motion"
import { useHoverEnabled } from "@/lib/use-media-query"

type Box = { x: number; y: number; w: number; h: number; label: string }
const spring = { type: "spring", stiffness: 360, damping: 30, mass: 0.6 } as const

/**
 * One highlight box that springs between chips as the cursor moves over them, across cards. The box carries its own inverted
 * copy of the chip's label, so it can sit above the cards without hiding the text underneath.
 */
export default function ChipField({ children }: { children: ReactNode }) {
  const enabled = useHoverEnabled()
  const root = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState<Box | null>(null)
  const [shown, setShown] = useState(false)
  const [placed, setPlaced] = useState(false)

  function over(e: PointerEvent<HTMLDivElement>) {
    if (!enabled || e.pointerType !== "mouse" || !root.current) return
    const chip = (e.target as HTMLElement).closest<HTMLElement>(".chip")
    if (!chip) {
      setShown(false)
      return
    }
    const a = root.current.getBoundingClientRect()
    const b = chip.getBoundingClientRect()
    setBox({ x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height, label: chip.textContent ?? "" })
    setShown(true)
  }

  return (
    <div ref={root} className="card-grid chip-field" onPointerOver={over} onPointerLeave={() => setShown(false)}>
      {children}
      {enabled && box && (
        <motion.div
          className="chip-highlight chip text-caption-1-medium"
          aria-hidden="true"
          initial={false}
          animate={{ x: box.x, y: box.y, width: box.w, height: box.h, opacity: shown ? 1 : 0 }}
          // The first placement jumps; after that the box springs from chip to chip.
          transition={placed ? { ...spring, opacity: { duration: 0.15 } } : { duration: 0 }}
          onAnimationComplete={() => {
            setPlaced(true)
          }}
        >
          {box.label}
        </motion.div>
      )}
    </div>
  )
}
