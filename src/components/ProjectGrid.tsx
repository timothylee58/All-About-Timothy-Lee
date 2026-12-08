"use client"

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion"
import { useHoverEnabled } from "@/lib/use-media-query"

export type ProjectPreview = { slug: string; title: string; descriptor: string; stack: string[]; preview?: string }

const GRID = 32
const WIDTH = 288
const HEIGHT = 208 // matches .project-preview, so the flip never depends on a guess
const snap = (v: number) => Math.round(v / GRID) * GRID
const spring = { stiffness: 300, damping: 32, mass: 0.6 }

function reset(el: HTMLElement | null) {
  el?.style.removeProperty("--rx")
  el?.style.removeProperty("--ry")
  el?.removeAttribute("data-hot")
}

/**
 * Wraps the project cards and adds three pointer effects by delegation, so the cards stay server components:
 * a glow that follows the cursor, a slight tilt toward it, and a floating preview window that trails the cursor on a 32px grid.
 */
export default function ProjectGrid({ projects, children }: { projects: ProjectPreview[]; children: ReactNode }) {
  const enabled = useHoverEnabled()
  const [active, setActive] = useState<string | null>(null)
  const card = useRef<HTMLElement | null>(null)
  const visible = useRef(false)
  const x = useSpring(useMotionValue(0), spring)
  const y = useSpring(useMotionValue(0), spring)

  function move(e: PointerEvent<HTMLDivElement>) {
    if (!enabled || e.pointerType !== "mouse") return
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-project]")
    const wasVisible = visible.current
    visible.current = !!el
    if (el !== card.current) {
      reset(card.current)
      card.current = el
      setActive(el?.dataset.project ?? null)
    }
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.dataset.hot = ""
    el.style.setProperty("--mx", e.clientX - r.left + "px")
    el.style.setProperty("--my", e.clientY - r.top + "px")
    el.style.setProperty("--rx", (0.5 - py) * 5 + "deg")
    el.style.setProperty("--ry", (px - 0.5) * 5 + "deg")
    // Flip to the other side of the cursor when the window would leave the viewport, horizontally or vertically.
    const flipX = e.clientX + 28 + WIDTH > window.innerWidth - 16
    const flipY = e.clientY + 28 + HEIGHT > window.innerHeight - 16
    const nx = snap(flipX ? e.clientX - 28 - WIDTH : e.clientX + 28)
    const ny = snap(flipY ? e.clientY - 28 - HEIGHT : e.clientY + 28)
    // The springs keep their last position (0,0 before the first hover), so the first placement after the window was hidden
    // must jump rather than glide from there.
    if (wasVisible) {
      x.set(nx)
      y.set(ny)
    } else {
      x.jump(nx)
      y.jump(ny)
    }
  }

  function leave() {
    reset(card.current)
    card.current = null
    visible.current = false
    setActive(null)
  }

  // If hover effects switch off while a card is hot (reduced motion or a narrower window), put the card back.
  useEffect(() => {
    if (!enabled) return
    return () => {
      reset(card.current)
      card.current = null
      visible.current = false
      setActive(null)
    }
  }, [enabled])

  const shown = projects.find((p) => p.slug === active)
  return (
    <div className="card-grid" onPointerMove={move} onPointerLeave={leave}>
      {children}
      <AnimatePresence>
        {enabled && shown && (
          <motion.div
            key="preview"
            className="project-preview"
            aria-hidden="true"
            style={{ x, y, width: WIDTH }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
          >
            {shown.preview ? (
              <Image src={shown.preview} alt="" fill unoptimized sizes="288px" className="object-cover" />
            ) : (
              <>
                <p className="eyebrow">Project</p>
                <p className="project-preview-title">{shown.title}</p>
                <p className="project-preview-desc text-body-2-regular">{shown.descriptor}</p>
                <p className="project-preview-stack">{shown.stack.slice(0, 4).join(" · ")}</p>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
