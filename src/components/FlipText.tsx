"use client"

import { motion, type Variants } from "framer-motion"
import { useMotionEnabled } from "@/lib/use-media-query"

const parent: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.03 } } }
const letter: Variants = {
  hidden: { y: "115%" },
  shown: { y: "0%", transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

/** Letters slide up out of a mask when the heading passes the lower part of the viewport, and slide back down when scrolled away. */
export default function FlipText({ children }: { children: string }) {
  const enabled = useMotionEnabled()
  if (!enabled) return <>{children}</>
  return (
    <motion.span
      className="flip-text"
      variants={parent}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: false, margin: "0px 0px -20% 0px" }}
    >
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {children.split(" ").map((word, w, words) => (
          <span key={w}>
            <span className="flip-word">
              {[...word].map((ch, i) => (
                <span className="flip-mask" key={i}>
                  <motion.span className="flip-letter" variants={letter}>
                    {ch}
                  </motion.span>
                </span>
              ))}
            </span>
            {w < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </motion.span>
  )
}
