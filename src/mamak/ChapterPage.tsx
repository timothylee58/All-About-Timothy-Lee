"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, type ReactNode } from "react"
import { RiCloseLine } from "@remixicon/react"
import { ButtonLink } from "@/components/base/buttons/button"
import { chapters, type Chapter } from "./menu"
import { Brush, NumberMark, Wordmark } from "./Lettering"
import { Vignette } from "./Illustration"

const pages = {
  projects: { art: "laptop", line: "Pick a project from the menu. I’ll print you a receipt." },
  journey: { art: "merdeka", line: "From setting up restaurant tills to writing software. Pick a stop." },
  passes: { art: "leftPass", line: "A scrapbook of hackathon builds and event passes." },
  "after-hours": { art: "mug", line: "One last order before the shutters come down." },
  contact: { art: "printer", line: "Got something in mind? Pull up a chair." },
} as const

export default function ChapterPage({ chapter, children }: { chapter: Chapter; children: ReactNode }) {
  const router = useRouter()
  useEffect(() => {
    function close(e: KeyboardEvent) {
      if (e.key === "Escape" && !e.defaultPrevented) router.push("/")
    }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [router])
  const { art, line } = pages[chapter.id]
  return (
    <div className="mk-paper" data-section={chapter.id}>
      <header className="mk-mast">
        <Wordmark />
        <nav aria-label="Portfolio">
          {chapters.map((c) => (
            <Link
              href={"/" + c.id}
              key={c.id}
              aria-current={chapter.id === c.id ? "page" : undefined}
              aria-label={c.title}
            >
              <Brush />
              <span className="mk-long">{c.label}</span>
              <span className="mk-short">{c.short}</span>
            </Link>
          ))}
        </nav>
        <ButtonLink
          variant="ghost"
          className="mk-close"
          href="/"
          aria-label="Back to the mamak"
          iconOnly
          leadingIcon={RiCloseLine}
        />
      </header>
      <main>
        <div className="mk-chapter">
          <div>
            <h1>
              <NumberMark numeral={chapter.numeral} />
              {chapter.title}
            </h1>
            <p>{line}</p>
          </div>
          <div className="mk-emblem">
            {chapter.id === "passes" && <Vignette kind="rightPass" />}
            <Vignette kind={art} />
          </div>
        </div>
        <svg className="mk-rule" aria-hidden="true" viewBox="0 0 1160 9" preserveAspectRatio="none">
          <path
            d="M1 5Q211 2 495 4T1159 3M7 7Q438 3 699 6T1154 6"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.2"
          />
          <path d="M12 4Q510 2 1137 5" stroke="currentColor" fill="none" strokeDasharray="28 4 3 4" />
        </svg>
        {children}
      </main>
    </div>
  )
}
