"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/base/buttons/button"
import { cx } from "@/utils/cx"
import { Grain, Illustration } from "./Illustration"
import Ink from "./Ink"
import { Brush, NumberMark, Signature, Wordmark } from "./Lettering"
import { chapters, type Destination } from "./menu"

const objects = [
  ["laptop", "projects", "Laptop"],
  ["train", "journey", "LRT train"],
  ["lanyards", "passes", "Lanyards"],
  ["fan", "after-hours", "Table fan"],
  ["cat", "after-hours", "Mamak cat"],
  ["printer", "contact", "Receipt printer"],
] as const

const menuById = new Map(chapters.map((c) => [c.id, c]))
const oldAnchors: Record<string, string> = {
  projects: "/projects",
  about: "/journey",
  skills: "/classic#skills",
  contact: "/contact",
  "flight-log": "/classic#flight-log",
}

type Snack = "tea" | "roti"
type Preview = Destination | "moon" | Snack | "tower"

export default function HomeScene() {
  const router = useRouter()
  const [preview, setPreview] = useState<Preview | null>(null)
  const [opening, setOpening] = useState<Destination | null>(null)
  const [snack, setSnack] = useState<Snack | null>(null)
  const [rain, setRain] = useState(false)
  const [paused, setPaused] = useState(false)
  const travel = useRef<number | undefined>(undefined)
  const serve = useRef<number | undefined>(undefined)

  useEffect(() => {
    function legacyLink() {
      const hash = location.hash.slice(1)
      if (Object.hasOwn(oldAnchors, hash)) router.replace(oldAnchors[hash])
    }
    function cancel(e: KeyboardEvent) {
      if (e.key === "Escape") {
        clearTimeout(travel.current)
        setOpening(null)
        setPreview(null)
        setSnack(null)
      }
    }
    legacyLink()
    window.addEventListener("hashchange", legacyLink)
    window.addEventListener("keydown", cancel)
    return () => {
      clearTimeout(travel.current)
      clearTimeout(serve.current)
      window.removeEventListener("hashchange", legacyLink)
      window.removeEventListener("keydown", cancel)
    }
  }, [router])

  function highlight(id: Preview) {
    return {
      onPointerEnter: () => setPreview(id),
      onPointerLeave: () => setPreview(null),
      onFocus: () => setPreview(id),
      onBlur: () => setPreview(null),
    }
  }

  function destination(id: Destination) {
    return {
      href: "/" + id,
      ...highlight(id),
      onNavigate(e: { preventDefault: () => void }) {
        clearTimeout(travel.current)
        if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return
        e.preventDefault()
        setOpening(id)
        travel.current = window.setTimeout(() => {
          router.push("/" + id)
        }, menuById.get(id)!.delay)
      },
    }
  }

  function order(item: Snack) {
    clearTimeout(serve.current)
    setSnack(item)
    serve.current = window.setTimeout(() => setSnack(null), 1800)
  }

  const active = opening ?? preview
  return (
    <main
      className="mk-home"
      data-over={active}
      data-open={opening}
      data-order={snack}
      data-rain={rain || undefined}
      data-paused={paused || undefined}
    >
      <Grain />
      <div className="mk-board">
        <header className="mk-heading">
          <Wordmark />
        </header>
        <div className="mk-index">
          <Signature />
          <nav className="mk-menu" aria-label="Portfolio">
            {chapters.map(({ id, label, numeral }) => (
              <Link
                key={id}
                prefetch
                {...destination(id)}
                data-active={
                  active === id ||
                  (id === "projects" && !chapters.some((c) => c.id === active)) ||
                  undefined
                }
              >
                <NumberMark numeral={numeral} />
                <span className="mk-label">
                  <Brush />
                  <span>{label}</span>
                </span>
              </Link>
            ))}
          </nav>
        </div>
        <div
          className="mk-picture"
          role="group"
          aria-label="Explore the illustrated mamak table and the street beyond"
        >
          <Illustration />
          {objects.map(([target, id, name]) => (
            <Link
              key={target}
              {...destination(id)}
              aria-label={name + " — " + menuById.get(id)!.title}
              className={cx("mk-target", "mk-hit-" + target)}
              data-object={target}
              prefetch={false}
            />
          ))}
          <Button
            variant="ghost"
            className="mk-target mk-hit-moon"
            aria-label="Moon — Pause illustration"
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
            {...highlight("moon")}
          />
          <Button
            variant="ghost"
            className="mk-target mk-hit-tower"
            aria-pressed={rain}
            aria-label="Petronas Twin Towers — Toggle rain"
            onClick={() => setRain(!rain)}
            {...highlight("tower")}
          />
          <Button
            variant="ghost"
            className="mk-target mk-hit-tea"
            aria-label="Order a teh tarik"
            onClick={() => order("tea")}
            {...highlight("tea")}
          />
          <Button
            variant="ghost"
            className="mk-target mk-hit-roti"
            aria-label="Order roti canai"
            onClick={() => order("roti")}
            {...highlight("roti")}
          />
          <span className="mk-order" role="status" lang="ms">
            {snack === "tea" ? "Teh tarik satu!" : snack === "roti" ? "Roti banjir, boss!" : ""}
          </span>
          <span aria-hidden="true" className="mk-weather" lang="ms">
            {rain ? "Hujan!" : "Nak hujan?"}
          </span>
          <span aria-hidden="true" className="mk-moon-label">
            {paused ? "Resume motion" : "Pause motion"}
          </span>
        </div>
      </div>
      {!paused && <Ink raining={rain} />}
      <span className="sr-only" role="status">
        {opening && "Opening " + menuById.get(opening)!.title}
      </span>
    </main>
  )
}
