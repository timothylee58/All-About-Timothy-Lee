"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { RiArrowLeftLine, RiArrowRightLine, RiPassportLine, RiCheckLine } from "@remixicon/react"
import { Button } from "@/components/base/buttons/button"
import { passes, type Pass } from "@/data/passes"

const storageKey = "midnight-mamak:stamps:v1"
const spreads = Math.ceil(passes.length / 2)
const byNumber = (n: number) => String(n).padStart(2, "0")

function passLabels(pass: Pass) {
  switch (pass.kind) {
    case "certificate":
      return { heading: pass.result, link: pass.linkLabel }
    case "build":
      return { heading: "Hackathon build", link: "View project" }
    case "registration":
      return { heading: "Event registration", link: "Event on Luma" }
  }
}

export default function Passes() {
  const [page, setPage] = useState(0)
  const [backwards, setBackwards] = useState(false)
  const [stamps, setStamps] = useState<string[]>([])
  const start = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(storageKey) || "[]")
        if (Array.isArray(saved))
          setStamps(passes.filter((p) => saved.includes(p.name)).map((p) => p.name))
      } catch {
        /* The album works in memory with storage disabled. */
      }
    })
    return () => cancelAnimationFrame(id)
  }, [])

  function stamp(name: string) {
    const next = stamps.includes(name) ? stamps.filter((s) => s !== name) : [...stamps, name]
    setStamps(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {}
  }

  function turn(delta: number) {
    setBackwards(delta < 0)
    setPage((n) => (n + delta + spreads) % spreads)
  }

  return (
    <section
      className="mk-scrapbook"
      aria-label="Pass collection"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault()
          turn(e.key === "ArrowLeft" ? -1 : 1)
        }
      }}
    >
      <div className="mk-book-tools">
        <div className="mk-pager">
          <Button
            variant="ghost"
            iconOnly
            aria-label="Previous spread"
            leadingIcon={RiArrowLeftLine}
            onClick={() => turn(-1)}
          />
          <span role="status">
            Spread {page + 1} of {spreads}
          </span>
          <Button
            variant="ghost"
            iconOnly
            aria-label="Next spread"
            leadingIcon={RiArrowRightLine}
            onClick={() => turn(1)}
          />
        </div>
        <p role="status">
          {stamps.length} of {passes.length} stamped
        </p>
      </div>
      <div
        className="mk-book"
        data-back={backwards || undefined}
        onTouchStart={(e) => {
          const touch = e.touches[0]
          start.current = e.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
        }}
        onTouchEnd={(e) => {
          if (!start.current) return
          const dx = e.changedTouches[0].clientX - start.current.x
          const dy = e.changedTouches[0].clientY - start.current.y
          if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.5) turn(dx < 0 ? 1 : -1)
          start.current = null
        }}
        onTouchCancel={() => {
          start.current = null
        }}
      >
        <div className="mk-binding" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        {passes.slice(page * 2, page * 2 + 2).map((p, i) => {
          const isStamped = stamps.includes(p.name)
          const labels = passLabels(p)
          return (
            <article key={p.name} className="mk-leaf">
              <div className="mk-ticket">
                <div className="mk-ticket-top">
                  <span>{labels.heading}</span>
                  <span>{byNumber(page * 2 + i + 1)}</span>
                </div>
                <h2>{p.name}</h2>
                <p className="mk-ticket-date">{p.detail}</p>
                <p className="mk-organisers">
                  Organised by <strong>{p.organisers}</strong>
                </p>
                {p.project && (
                  <p className="mk-notes">
                    <b>{p.project}</b> — {p.note}
                  </p>
                )}
                {p.kind === "certificate" && (
                  <div className="mk-pass-certificates">
                    {p.documents.map(({ certificate, label }) => (
                      <a
                        key={certificate.href}
                        href={certificate.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Image
                          src={certificate.image}
                          alt=""
                          width={certificate.width}
                          height={certificate.height}
                          unoptimized
                        />
                        <span className="mk-inline">{label}</span>
                        {p.documents.length === 1 && <small>Issued {certificate.date}</small>}
                        <span className="sr-only"> for {p.name}</span>
                      </a>
                    ))}
                  </div>
                )}
                {p.posts && (
                  <div className="mk-pass-posts">
                    {p.posts.map(({ label, activity }) => (
                      <a
                        key={activity}
                        className="mk-inline"
                        href={"https://www.linkedin.com/feed/update/urn:li:activity:" + activity + "/"}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label + " — " + p.name}
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                )}
                {isStamped && (
                  <div className="mk-stamp" aria-hidden="true">
                    Koleksi
                    <br />
                    Mamak
                  </div>
                )}
                <footer>
                  <a className="mk-inline" href={p.url} target="_blank" rel="noreferrer">
                    {labels.link}
                  </a>
                  <Button
                    variant="ghost"
                    leadingIcon={isStamped ? RiCheckLine : RiPassportLine}
                    aria-pressed={isStamped}
                    aria-label={(isStamped ? "Remove stamp from " : "Stamp ") + p.name}
                    onClick={() => stamp(p.name)}
                  >
                    {isStamped ? "Stamped" : "Stamp"}
                  </Button>
                </footer>
              </div>
            </article>
          )
        })}
      </div>
      <noscript>
        <ol>
          {passes.slice(2).map((p) => (
            <li key={p.url}>
              <a className="mk-inline" href={p.url}>
                {p.name}
              </a>
            </li>
          ))}
        </ol>
      </noscript>
    </section>
  )
}
