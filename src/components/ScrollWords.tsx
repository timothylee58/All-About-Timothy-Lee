"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { useMotionEnabled } from "@/lib/use-media-query"

const STEP = 2 // px each word sits further right than the one before it on its line
const MAX = 24

function Word({ children, index, progress }: { children: string; index: number; progress: MotionValue<number> }) {
  const x = useTransform(progress, [0, 1], [0, Math.min(index * STEP, MAX)])
  return (
    <motion.span data-w="" className="scroll-word" style={{ x }}>
      {children}
    </motion.span>
  )
}

/**
 * Scroll scrubs the words apart: every word is pushed right by its position in its line, so each gap on a line widens evenly.
 * Positions are measured per rendered line, so wrapping at any width stays correct.
 */
export default function ScrollWords({ text }: { text: string }) {
  const enabled = useMotionEnabled()
  const ref = useRef<HTMLSpanElement>(null)
  const [lineIndex, setLineIndex] = useState<number[]>([])
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 40%", "end 0%"] })
  const words = text.split(" ")

  useEffect(() => {
    const el = ref.current
    if (!enabled || !el) return
    const measure = () => {
      let top = Number.NaN
      let pos = 0
      const next = [...el.querySelectorAll<HTMLElement>("[data-w]")].map((w) => {
        if (w.offsetTop !== top) {
          top = w.offsetTop
          pos = 0
        }
        return pos++
      })
      setLineIndex((prev) => (prev.join() === next.join() ? prev : next))
    }
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [enabled, text])

  if (!enabled) return <>{text}</>
  return (
    <span ref={ref} className="scroll-words">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <Word index={lineIndex[i] ?? 0} progress={scrollYProgress}>
              {w}
            </Word>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  )
}
