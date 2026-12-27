"use client"

import { useRef, useState, type PointerEvent } from "react"
import Link from "next/link"
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiDownloadLine,
  RiPrinterLine,
  RiScissorsCutLine,
} from "@remixicon/react"
import { Button, ButtonLink } from "@/components/base/buttons/button"
import { projects, type Project } from "@/data/projects"

function titleFor(p: Project) {
  return p.slug === "this-portfolio-contribution-skyline" ? "Contribution Skyline" : p.title
}

function receiptFor(p: Project, live: string | null) {
  const rows = [
    "Timothy Lee    /    Midnight Mamak",
    "----------------------------------",
    titleFor(p),
    p.descriptor,
    "",
    ...p.bullets,
    "",
    p.stack.join(", "),
    live,
    p.repoUrl,
    "",
    "Terima kasih!",
  ]
  return (
    "data:text/plain;charset=utf-8," +
    encodeURIComponent(rows.filter((row) => row !== null).join("\r\n"))
  )
}

function Receipt({ index }: { index: number }) {
  const p = projects[index]
  const [detached, setDetached] = useState(false)
  const [pull, setPull] = useState(0)
  const start = useRef<number | null>(null)
  const live = p.slug === "this-portfolio-contribution-skyline" ? "/classic#flight-log" : p.liveUrl

  function finish(e: PointerEvent<HTMLButtonElement>) {
    if (start.current === null) return
    if (e.clientY - start.current > 48) setDetached(true)
    start.current = null
    setPull(0)
  }

  return (
    <div className="mk-feed" data-detached={detached || undefined}>
      <div className="mk-slot" aria-hidden="true" />
      <article
        className="mk-slip"
        aria-label={titleFor(p) + " receipt"}
        style={{ translate: "0 " + pull + "px" }}
      >
        <div className="mk-slip-head">
          <span>Midnight Mamak</span>
          <span>No. {String(index + 1).padStart(2, "0")}</span>
        </div>
        <h2>{titleFor(p)}</h2>
        <p className="mk-summary">{p.descriptor}</p>
        <div className="mk-method">
          {p.bullets.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <p className="mk-tech">{p.stack.join(" / ")}</p>
        <div className="mk-sources">
          {live && (
            <a href={live} target="_blank" rel="noreferrer">
              View live
            </a>
          )}
          {p.repoUrl && (
            <a href={p.repoUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
        </div>
        <div className="mk-tear">
          {detached ? (
            <>
              <ButtonLink
                variant="ghost"
                leadingIcon={RiDownloadLine}
                download={p.slug + "-receipt.txt"}
                href={receiptFor(
                  p,
                  live?.startsWith("/") ? new URL(live, window.location.origin).href : live,
                )}
              >
                Save receipt
              </ButtonLink>
              <Button variant="ghost" leadingIcon={RiPrinterLine} onClick={() => setDetached(false)}>
                Reprint
              </Button>
            </>
          ) : (
            <Button
              className="mk-handle"
              variant="ghost"
              leadingIcon={RiScissorsCutLine}
              onPointerDown={(e) => {
                if (!e.isPrimary || e.button !== 0) return
                start.current = e.clientY
                e.currentTarget.setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => {
                if (start.current !== null) setPull(Math.min(62, Math.max(0, e.clientY - start.current)))
              }}
              onPointerUp={finish}
              onPointerCancel={() => {
                start.current = null
                setPull(0)
              }}
              onClick={() => setDetached(true)}
            >
              Tear off receipt
            </Button>
          )}
        </div>
      </article>
    </div>
  )
}

export default function Projects() {
  const [index, setIndex] = useState(0)
  const slip = useRef<HTMLDivElement>(null)
  function select(i: number, fromList = false) {
    setIndex((i + projects.length) % projects.length)
    if (fromList && matchMedia("(max-width: 760px)").matches) {
      slip.current?.scrollIntoView({ block: "start" })
      slip.current?.focus({ preventScroll: true })
    }
  }
  return (
    <section className="mk-projects">
      <div className="mk-list">
        <h2>On the menu</h2>
        <ol>
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Button variant="ghost" aria-pressed={i === index} onClick={() => select(i, true)}>
                <span>{titleFor(p)}</span>
                <i aria-hidden="true" />
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              </Button>
            </li>
          ))}
        </ol>
      </div>
      <div ref={slip} tabIndex={-1} className="mk-order-area">
        <div className="mk-pager">
          <Button
            variant="ghost"
            iconOnly
            aria-label="Previous project"
            leadingIcon={RiArrowLeftLine}
            onClick={() => select(index - 1)}
          />
          <span role="status">
            Project {index + 1} of {projects.length}
            <span className="sr-only">, {titleFor(projects[index])}</span>
          </span>
          <Button
            variant="ghost"
            iconOnly
            aria-label="Next project"
            leadingIcon={RiArrowRightLine}
            onClick={() => select(index + 1)}
          />
        </div>
        <Receipt key={index} index={index} />
      </div>
      <noscript>
        <Link href="/classic#projects" prefetch={false}>
          All projects and source links
        </Link>
      </noscript>
    </section>
  )
}
