"use client"

import Brand from "@/components/Brand"
import ClassicNav from "@/components/ClassicNav"
import dynamic from "next/dynamic"
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { useReducedMotion } from "framer-motion"
import useEmblaCarousel from "embla-carousel-react"
import {
  RiArrowRightLine,
  RiArrowLeftLine,
  RiArrowRightUpLine,
  RiCloseLine,
  RiLayoutGridLine,
  RiMapPin2Line,
  RiPlanetLine,
} from "@remixicon/react"
import { Button, ButtonLink } from "@/components/base/buttons/button"
import { ScrollFade, useScrollFade } from "@/components/foundations/scroll-fade/scroll-fade"
import { cx } from "@/utils/cx"
import { landing, placeholders, subtitles, worlds } from "@/data/mission"
import { identity } from "@/data/site"
import { useMission } from "./store"
import { Network } from "./PortfolioCards"
import { Compass, Constellation, Shield } from "./Games"
import { Recap } from "./Recap"

const Canvas = dynamic(() => import("./MissionCanvas"), { ssr: false })
const Games = [Constellation, Compass, Shield]
const sections = ["projects", "about", "skills", "contact"]
class CanvasBoundary extends Component<
  { children: ReactNode; onFail: () => void },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onFail()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}
function canFly() {
  try {
    if ((navigator as Navigator & { connection?: { saveData: boolean } }).connection?.saveData)
      return false
    const context = document
      .createElement("canvas")
      .getContext("webgl2", { failIfMajorPerformanceCaveat: false })
    if (!context) return false
    context.getExtension("WEBGL_lose_context")?.loseContext()
    return true
  } catch {
    return false
  }
}
function cursor(e: React.PointerEvent<HTMLButtonElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--cursor-x", e.clientX - r.left + "px")
  e.currentTarget.style.setProperty("--cursor-y", e.clientY - r.top + "px")
}
function Worlds({ onSelect, completed }: { onSelect: (i: number) => void; completed: number[] }) {
  return (
    <nav aria-label="Destinations" className="world-strip">
      {worlds.map((w, i) => (
        <Button key={w.id} variant="ghost" className="world-link" onClick={() => onSelect(i)}>
          <span className={cx("thumb", w.id)} aria-hidden="true" />
          <span className="world-label">
            <small>
              {w.name}
              {completed.includes(i) ? " · Complete" : ""}
            </small>
            <strong>{w.section}</strong>
          </span>
          <RiArrowRightUpLine aria-hidden="true" />
        </Button>
      ))}
    </nav>
  )
}
function Picker() {
  const { world, select } = useMission()
  const [ref, api] = useEmblaCarousel({ loop: true, startIndex: world })
  useEffect(() => {
    if (!api) return
    const update = () => select(api.selectedScrollSnap(), "carousel")
    api.on("select", update)
    return () => {
      api.off("select", update)
    }
  }, [api, select])
  useEffect(() => {
    api?.scrollTo(world)
  }, [api, world])
  return (
    <div className="picker">
      <p className="eyebrow">Mission destinations</p>
      <div className="overflow-hidden" ref={ref}>
        <div className="flex">
          {worlds.map((w, i) => (
            <div key={w.id} className="picker-slide" aria-hidden={i !== world}>
              <p className="eyebrow">
                Planet 0{i + 1} · {w.section}
              </p>
              <h1 className="display">{w.name}</h1>
              <p>{w.question}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex gap-3 items-center">
        <Button
          variant="ghost"
          className="round-control"
          iconOnly
          leadingIcon={RiArrowLeftLine}
          aria-label="Previous planet"
          onClick={() => api?.scrollPrev()}
        />
        <Button className="mission-cta" trailingIcon={RiArrowRightLine} onClick={() => select(world)}>
          Explore {worlds[world].name}
        </Button>
        <Button
          variant="ghost"
          className="round-control"
          iconOnly
          leadingIcon={RiArrowRightLine}
          aria-label="Next planet"
          onClick={() => api?.scrollNext()}
        />
      </div>
    </div>
  )
}
function ScrollPanel({ children }: { children: ReactNode }) {
  const { progress, onScroll } = useScrollFade()
  return (
    <div className="panel-wrap">
      <div className="scroll-panel" onScroll={onScroll} tabIndex={0}>
        {children}
      </div>
      <ScrollFade progress={progress} />
    </div>
  )
}
function PlanetPanel({ flightLog, reduced }: { flightLog: ReactNode; reduced: boolean }) {
  const { stage, world, go, complete, completed } = useMission(),
    w = worlds[world],
    Game = Games[world]
  const [play, setPlay] = useState(false)
  return (
    <ScrollPanel key={stage}>
      <div className="panel-inside">
        {stage !== "recap" && (
          <p className="eyebrow">
            {w.name} · {w.section}
          </p>
        )}
        {stage === "briefing" && (
          <>
            <h2>Mission briefing</h2>
            <div className="grid gap-3">
              {w.briefing.map(([title, body]) => (
                <div key={title} className="brief-row">
                  <h3 className="text-headline-medium">{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
            <Button className="mission-cta" onClick={() => go("game")}>
              Begin {w.game.toLowerCase()}
            </Button>
          </>
        )}
        {stage === "game" && (
          <>
            {reduced && !play ? (
              <>
                <h2>{w.game}</h2>
                <Button className="mission-cta" onClick={complete}>
                  Reveal {w.section}
                </Button>
                <Button variant="ghost" onClick={() => setPlay(true)}>
                  Play anyway
                </Button>
              </>
            ) : (
              <Game onWin={complete} />
            )}
            <Button variant="ghost" onClick={complete}>
              Skip game →
            </Button>
          </>
        )}
        {stage === "complete" && (
          <>
            <h2 role="status">{w.complete}</h2>
            <p>{completed.length} of 3 destinations complete.</p>
            <Button className="mission-cta" trailingIcon={RiArrowRightLine} onClick={() => go("recap")}>
              Open recap
            </Button>
          </>
        )}
        {stage === "recap" && (
          <Recap
            world={world}
            flightLog={flightLog}
            done={() => go(completed.length === 3 ? "finish" : "carousel")}
          />
        )}
      </div>
    </ScrollPanel>
  )
}

export default function MissionShell({
  children,
  flightLog,
}: {
  children: ReactNode
  flightLog: ReactNode
}) {
  const { stage, step, world, completed, setStep, go, select } = useMission()
  const [view, setMode] = useState<"boot" | "mission" | "classic">("boot")
  const [ready, setReady] = useState(false),
    [canRender, setCanRender] = useState(false),
    [index, setIndex] = useState(false),
    [hint, setHint] = useState(true)
  const [mayFly, setMayFly] = useState(false),
    [delayDone, setDelayDone] = useState(false)
  const mode = view === "boot" && ready && delayDone ? "mission" : view
  const reduced = !!useReducedMotion(),
    w = worlds[world]
  const dialog = useRef<HTMLDialogElement>(null),
    menuButton = useRef<HTMLButtonElement>(null),
    screen = useRef<HTMLDivElement>(null)
  const wheel = useRef(0),
    initialScreen = useRef(true)
  const setFailed = useCallback(() => {
    setMayFly(false)
    setMode("classic")
  }, [])
  const markReady = useCallback(() => setReady(true), [])
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      let preferClassic = false
      try {
        preferClassic = localStorage.getItem("portfolio-view") === "classic"
      } catch {}
      const directLink = sections.includes(location.hash.slice(1))
      const wantsClassic = preferClassic || directLink
      const allowed = wantsClassic ? typeof WebGL2RenderingContext !== "undefined" : canFly()
      setMayFly(allowed)
      if (!allowed || wantsClassic) setMode("classic")
      else {
        useMission.getState().go("landing")
        useMission.getState().setStep(0)
        setCanRender(true)
      }
    })
    const timer = window.setTimeout(() => setDelayDone(true), 600)
    return () => {
      cancelAnimationFrame(id)
      clearTimeout(timer)
    }
  }, [])
  useEffect(() => {
    if (process.env.NODE_ENV === "development") console.info("Unfilled portfolio fields", placeholders)
  }, [])
  useEffect(() => {
    if (index) dialog.current?.showModal()
    else if (dialog.current?.open) dialog.current.close()
  }, [index])
  useEffect(() => {
    if (initialScreen.current) {
      initialScreen.current = false
      return
    }
    if (mode === "mission") screen.current?.focus({ preventScroll: true })
  }, [stage, world, mode])
  function save(view: string) {
    try {
      localStorage.setItem("portfolio-view", view)
    } catch {}
  }
  function classic(id?: string) {
    setIndex(false)
    save("classic")
    setMode("classic")
    requestAnimationFrame(() => {
      const target = document.getElementById(id || "intro")
      target?.scrollIntoView()
      target?.setAttribute("tabindex", "-1")
      target?.focus({ preventScroll: true })
    })
  }
  function enter() {
    save("mission")
    if (!canFly()) {
      setMayFly(false)
      return
    }
    setCanRender(true)
    setReady(false)
    setDelayDone(true)
    setStep(0)
    go("landing")
    setMode("boot")
    window.scrollTo(0, 0)
  }
  function next() {
    if (step < 3) setStep(step + 1)
    else go("carousel")
  }
  useEffect(() => {
    if (mode !== "mission" || index) return
    const advance = () => (step < 3 ? setStep(step + 1) : go("carousel"))
    function key(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (
        stage === "landing" &&
        (e.key === "ArrowRight" || (e.key === " " && !(e.target as HTMLElement).closest("button,a")))
      ) {
        e.preventDefault()
        advance()
      } else if (stage === "landing" && e.key === "ArrowLeft") {
        e.preventDefault()
        setStep(step - 1)
      } else if (stage === "carousel" && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault()
        select(world + (e.key === "ArrowLeft" ? -1 : 1), "carousel")
      }
    }
    function scroll(e: WheelEvent) {
      if (stage !== "landing" || Math.abs(e.deltaY) < 18 || performance.now() - wheel.current < 650)
        return
      wheel.current = performance.now()
      if (e.deltaY > 0) advance()
      else setStep(step - 1)
    }
    window.addEventListener("keydown", key)
    window.addEventListener("wheel", scroll, { passive: true })
    return () => {
      window.removeEventListener("keydown", key)
      window.removeEventListener("wheel", scroll)
    }
  }, [go, index, mode, select, setStep, stage, step, world])
  const landingScreen = stage === "landing",
    picker = stage === "carousel",
    welcome = stage === "welcome",
    tutorial = stage === "tutorial",
    finish = stage === "finish"
  const inPanel = !landingScreen && !picker && !welcome && !tutorial
  return (
    <>
      {mode !== "classic" && (
        <main className={cx("mission", !landingScreen && !finish && w.id)} data-stage={stage}>
          <div className="space-art" aria-hidden="true" />
          {canRender && (
            <CanvasBoundary onFail={setFailed}>
              <Canvas reduced={reduced} onReady={markReady} onFail={setFailed} />
            </CanvasBoundary>
          )}
          <header className="mission-header">
            <Button
              variant="ghost"
              className="skip-link"
              trailingIcon={RiArrowRightUpLine}
              onClick={() => classic()}
            >
              Skip mission
            </Button>
            <Brand />
            <div className="header-actions">
              <Button
                ref={menuButton}
                variant="ghost"
                leadingIcon={RiLayoutGridLine}
                onClick={() => setIndex(true)}
                aria-label="Mission index"
                aria-haspopup="dialog"
              >
                Mission index
              </Button>
            </div>
          </header>
          <div
            className="scene-body"
            ref={screen}
            tabIndex={-1}
            aria-label={
              landingScreen ? "Mission introduction" : finish ? "Contact" : w.name + " · " + stage
            }
          >
            {landingScreen && (
              <div
                className="landing-text"
                key={step}
                onClick={(e) => {
                  if (!(e.target as HTMLElement).closest("button,a")) next()
                }}
              >
                <h1 className="display">
                  {landing[step].map((s, i) => (
                    <span key={s} className={i === landing[step].length - 1 ? "accent-line" : undefined}>
                      {s}
                    </span>
                  ))}
                </h1>
                <p className="landing-sub">
                  {step === 0 && <RiMapPin2Line aria-hidden="true" />}
                  {step === 0 ? identity.location : subtitles[step]}
                </p>
                <div className="flex gap-4 flex-wrap items-center">
                  <Button className="mission-cta" trailingIcon={RiArrowRightLine} onClick={next}>
                    {step === 3 ? "Begin the mission" : "Next briefing"}
                  </Button>
                  {step < 3 && (
                    <Button variant="ghost" className="quiet-link" onClick={() => go("carousel")}>
                      Skip intro
                    </Button>
                  )}
                </div>
              </div>
            )}
            {picker && (
              <>
                <button
                  onPointerMove={cursor}
                  className="gutter prev"
                  aria-label="Select previous world"
                  tabIndex={-1}
                  onClick={() => select(world - 1, "carousel")}
                />
                <Picker />
                <button
                  onPointerMove={cursor}
                  className="gutter next"
                  aria-label="Select next world"
                  tabIndex={-1}
                  onClick={() => select(world + 1, "carousel")}
                />
              </>
            )}
            {(welcome || tutorial) && (
              <div className="landing-text world-welcome">
                <p className="eyebrow">
                  Planet 0{world + 1} · {w.name} / {w.section}
                </p>
                <h1 className="display">{welcome ? w.question : "Find the signal."}</h1>
                <p>
                  {welcome ? (
                    w.intro
                  ) : (
                    <>
                      <span className="desktop-pilot">
                        Move your mouse or use the arrow keys to steer toward the green signal.
                      </span>
                      <span className="touch-pilot">
                        Hold left or right to steer toward the green signal.
                      </span>
                    </>
                  )}
                </p>
                <Button
                  className="mission-cta"
                  trailingIcon={RiArrowRightLine}
                  onClick={() => go(welcome ? "tutorial" : "briefing")}
                >
                  {welcome ? "Explore" : "Activate signal and open briefing"}
                </Button>
              </div>
            )}
            {inPanel &&
              (finish ? (
                <ScrollPanel>
                  <div className="panel-inside">
                    <p className="eyebrow">
                      {completed.length === 3 ? "Mission complete." : "Contact mission"}
                    </p>
                    <h1>Ready to build something together?</h1>
                    <Network constellation />
                    <div className="flex flex-wrap gap-2">
                      <Button className="mission-cta" onClick={() => go("carousel")}>
                        Explore another planet
                      </Button>
                      <Button variant="ghost" onClick={() => classic()}>
                        View classic portfolio
                      </Button>
                    </div>
                  </div>
                </ScrollPanel>
              ) : (
                <PlanetPanel key={world} flightLog={flightLog} reduced={reduced} />
              ))}
          </div>
          <footer className="mission-footer">
            {landingScreen ? (
              <>
                <div className="foot-label">
                  <span className="eyebrow">Mission destinations</span>
                  <div className="step-counter">
                    <span>BRIEFING 0{step + 1} / 04</span>
                    <div aria-label="Briefing progress" className="segments">
                      {landing.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setStep(i)}
                          aria-label={"Go to briefing " + (i + 1)}
                          aria-current={step === i ? "step" : undefined}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <Worlds onSelect={select} completed={completed} />
              </>
            ) : (
              <div className="footer-nav">
                <Button
                  className="quiet-link"
                  variant="ghost"
                  leadingIcon={RiPlanetLine}
                  onClick={() => go("carousel")}
                >
                  Destinations
                </Button>
                <span className="eyebrow">{completed.length} / 3 complete</span>
                <Button
                  variant="ghost"
                  className="quiet-link"
                  onClick={() => go("finish")}
                  trailingIcon={RiArrowRightUpLine}
                >
                  Skip to contact
                </Button>
              </div>
            )}
          </footer>
          {hint && (
            <div className="rotate-hint">
              Rotate for the best view.
              <Button
                aria-label="Dismiss rotation hint"
                variant="ghost"
                iconOnly
                leadingIcon={RiCloseLine}
                onClick={() => setHint(false)}
              />
            </div>
          )}
          {mode === "boot" && (
            <div className="boot" role="status">
              <Brand />
              <p>Booting mission…</p>
              <progress max={2} value={Number(canRender) + Number(ready)} />
              <i />
              <i />
              <i />
            </div>
          )}
          <dialog
            aria-label="Mission index"
            ref={dialog}
            className="index-dialog"
            onCancel={() => setIndex(false)}
            onClose={() => {
              setIndex(false)
              menuButton.current?.focus()
            }}
          >
            <div className="flex items-center justify-between gap-4">
              <h2>Mission index</h2>
              <Button
                variant="ghost"
                iconOnly
                leadingIcon={RiCloseLine}
                aria-label="Close index"
                onClick={() => setIndex(false)}
              />
            </div>
            <div className="grid gap-2 mt-5">
              {[...worlds.map((v) => v.section), "Contact"].map((label, i) => (
                <Button
                  key={label}
                  variant="secondary"
                  className="h-12 justify-between"
                  trailingIcon={RiArrowRightLine}
                  onClick={() => classic(sections[i])}
                >
                  {label}
                </Button>
              ))}
              <ButtonLink
                href="/resume"
                variant="secondary"
                className="h-12 justify-between"
                trailingIcon={RiArrowRightLine}
              >
                Resume
              </ButtonLink>
            </div>
          </dialog>
        </main>
      )}
      <div id="classic-view" className="classic" data-covered={mode !== "classic"}>
        <ClassicNav allowed={mayFly} onEnter={enter} />
        {children}
      </div>
      <noscript>
        <style>
          {".mission{display:none!important}#classic-view[data-covered]{display:block!important}"}
        </style>
        <ButtonLink href="#projects">Skip to projects</ButtonLink>
      </noscript>
    </>
  )
}
