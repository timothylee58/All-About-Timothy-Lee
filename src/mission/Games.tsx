"use client"

import { useEffect, useRef, useState, type PointerEvent } from "react"
import { RiArrowRightLine, RiShieldLine } from "@remixicon/react"
import { Button } from "@/components/base/buttons/button"
import { projects } from "@/data/projects"
import { experience, skillGroups, threats } from "@/data/profile"
import { useMission } from "./store"
import { ProjectCard, RoleCard, Chips } from "./PortfolioCards"

const vibrate = (duration: number) => navigator.vibrate?.(duration)
type GameProps = { onWin: () => void }
const paths = [
  [
    [20, 35],
    [48, 14],
    [81, 32],
    [72, 74],
    [36, 85],
    [12, 61],
  ],
  [
    [13, 46],
    [33, 18],
    [69, 18],
    [87, 50],
    [52, 84],
  ],
  [
    [12, 70],
    [28, 36],
    [52, 16],
    [84, 29],
    [72, 66],
    [41, 82],
  ],
  [
    [18, 31],
    [51, 12],
    [77, 35],
    [88, 68],
    [63, 82],
    [27, 72],
  ],
  [
    [14, 58],
    [32, 22],
    [68, 16],
    [85, 52],
    [62, 82],
    [35, 77],
  ],
]

export function Constellation({ onWin }: GameProps) {
  const [round, setRound] = useState(0),
    [count, setCount] = useState(0)
  const nodes = paths[round],
    revealed = count > nodes.length,
    project = projects[round]
  const drag = useRef(false)
  function connect(index: number) {
    setCount((n) => (n <= nodes.length && index === n % nodes.length ? n + 1 : n))
  }
  function trace(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current || revealed) return
    const rect = event.currentTarget.getBoundingClientRect()
    const [x, y] = nodes[count % nodes.length]
    if (
      Math.hypot(
        event.clientX - rect.left - (x * rect.width) / 100,
        event.clientY - rect.top - (y * rect.height) / 100,
      ) <= 24
    )
      connect(count % nodes.length)
  }
  return (
    <div className="game-content">
      <p className="eyebrow">Constellation {round + 1} / 5</p>
      {revealed ? (
        <>
          <ProjectCard project={project} />
          <Button
            className="mission-cta"
            trailingIcon={RiArrowRightLine}
            onClick={() => {
              vibrate(30)
              if (round === 4) onWin()
              else {
                setRound(round + 1)
                setCount(0)
              }
            }}
          >
            {round === 4 ? "Complete mission" : "Next constellation"}
          </Button>
        </>
      ) : (
        <>
          <h2>Connect the white stars.</h2>
          <p>Tap the numbered stars in order, then close the constellation.</p>
          <div
            className="constellation game-board"
            onPointerDown={(e) => {
              drag.current = true
              trace(e)
            }}
            onPointerMove={trace}
            onPointerUp={() => (drag.current = false)}
            onPointerCancel={() => (drag.current = false)}
            onPointerLeave={() => (drag.current = false)}
          >
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polygon points={nodes.map((p) => p.join(",")).join(" ")} className="guide" />
              <polyline
                points={nodes
                  .slice(0, count)
                  .map((p) => p.join(","))
                  .join(" ")}
              />
            </svg>
            <span className="data-glyph" aria-hidden="true">
              ✧
            </span>
            {nodes.map(([x, y], i) => (
              <Button
                key={i}
                variant="ghost"
                className="star-node"
                style={{ left: x + "%", top: y + "%" }}
                data-next={i === count % nodes.length}
                data-lit={i < count}
                aria-label={
                  count === nodes.length && i === 0 ? "Close constellation" : "Connect star " + (i + 1)
                }
                onClick={() => connect(i)}
              >
                {i + 1}
              </Button>
            ))}
          </div>
          <p role="status">
            {count === nodes.length
              ? "Return to star 1 to reveal the build."
              : "Next star · " + (count + 1)}
          </p>
        </>
      )}
    </div>
  )
}

export function Compass({ onWin }: GameProps) {
  const [round, setRound] = useState(0),
    [misses, setMisses] = useState(0),
    [result, setResult] = useState("")
  const needle = useRef<HTMLDivElement>(null),
    angle = useRef(0)
  const role = experience[round],
    target = (65 + round * 49) % 360,
    arc = 28 - (10 * round) / (experience.length - 1)
  useEffect(() => {
    if (result) return
    let frame = 0,
      last = 0
    const tick = (now: number) => {
      if (last && !document.hidden)
        angle.current =
          (angle.current + (Math.min(now - last, 60) / 1000) * (90 + (60 * round) / (experience.length - 1))) % 360
      last = now
      if (needle.current) needle.current.style.transform = "rotate(" + angle.current + "deg)"
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [round, result])
  function stop() {
    const hit = Math.abs(((angle.current - target + 540) % 360) - 180) <= arc / 2
    vibrate(hit ? 30 : 15)
    if (hit || misses === 2) setResult(hit ? "On course." : "Course corrected.")
    else setMisses(misses + 1)
  }
  return (
    <div className="game-content">
      <p className="eyebrow">Compass · Round {round + 1} / {experience.length}</p>
      {result ? (
        <>
          <p role="status">{result}</p>
          <RoleCard role={role} />
          <Button
            className="mission-cta"
            onClick={() => {
              if (round === experience.length - 1) onWin()
              else {
                setRound(round + 1)
                setResult("")
                setMisses(0)
              }
            }}
          >
            {round === experience.length - 1 ? "Complete mission" : "Next role"}
          </Button>
        </>
      ) : (
        <>
          <h2>Stop the needle.</h2>
          <p>Time your stop inside the highlighted arc.</p>
          <div
            className="compass"
            style={{
              backgroundImage:
                "conic-gradient(from " +
                (target - arc / 2) +
                "deg,var(--m-amber) 0deg " +
                arc +
                "deg,transparent " +
                arc +
                "deg)",
            }}
          >
            <div className="compass-face" />
            <span className="north">N</span>
            <div className="needle" ref={needle} />
          </div>
          <Button autoFocus className="mission-cta" onClick={stop}>
            Tap to stop
          </Button>
          <p role="status">
            {misses ? "Off course, try again. " : ""}
            {3 - misses} attempts left
          </p>
        </>
      )}
      <ol className="timeline-strip" aria-label="Role timeline">
        {experience.map((r, i) => (
          <li
            key={r.title}
            title={r.company + " · " + r.start}
            data-lit={i < round || (i === round && !!result)}
          >
            {i + 1}
          </li>
        ))}
      </ol>
    </div>
  )
}

const TAU = Math.PI * 2
export function Shield({ onWin }: GameProps) {
  const [queue, setQueue] = useState(threats.map((_, i) => i)),
    [hits, setHits] = useState(0)
  const [feedback, setFeedback] = useState(""),
    [turn, setTurn] = useState(0)
  const [blocked, setBlocked] = useState<number[]>([])
  const board = useRef<HTMLDivElement>(null),
    shard = useRef<HTMLDivElement>(null),
    shield = useRef<HTMLDivElement>(null),
    facing = useRef(0)
  const active = queue[0],
    incoming = (((active * 137 + turn * 53) % 360) * Math.PI) / 180
  const lost = hits >= 5,
    won = blocked.length === threats.length
  function aim(angle: number) {
    facing.current = angle
    if (shield.current) shield.current.style.transform = "rotate(" + angle + "rad)"
  }
  function pointer(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    aim(Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2))
  }
  useEffect(() => {
    if (lost || won) return
    let elapsed = 0,
      last = 0,
      frame = 0
    const tick = (now: number) => {
      if (last && !document.hidden) elapsed += Math.min(now - last, 80)
      last = now
      const fraction = Math.min(elapsed / (turn === 0 ? 2200 : 1250), 1)
      const radius = 46 - 22 * fraction
      if (shard.current) {
        shard.current.style.left = 50 + Math.cos(incoming) * radius + "%"
        shard.current.style.top = 50 + Math.sin(incoming) * radius + "%"
      }
      if (fraction < 1) {
        frame = requestAnimationFrame(tick)
        return
      }
      const caught =
        Math.abs(Math.atan2(Math.sin(incoming - facing.current), Math.cos(incoming - facing.current))) <=
        (35 * Math.PI) / 180
      const risk = threats[active]
      useMission.getState().impact(caught)
      vibrate(caught ? 30 : 15)
      if (caught) {
        setBlocked((prev) => [...prev, active])
        setFeedback(risk.threat + " · " + risk.defence + " · " + risk.project)
        setQueue((q) => q.slice(1))
      } else {
        setHits((n) => n + 1)
        setFeedback(risk.threat + " got through. Shard re-queued.")
        setQueue((q) => [...q.slice(1), active])
      }
      setTurn((n) => n + 1)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, incoming, lost, won, turn])
  return (
    <div className="game-content">
      <p className="eyebrow">Shield defend · {blocked.length} / 12 blocks</p>
      <h2>{won ? "Core secured." : lost ? "Keep defending." : "Defend the core."}</h2>
      {lost ? (
        <Button
          className="mission-cta"
          onClick={() => {
            setQueue(threats.map((_, i) => i))
            useMission.getState().resetCore()
            setHits(0)
            setBlocked([])
            setTurn(0)
            setFeedback("")
            aim(0)
          }}
        >
          Retry
        </Button>
      ) : won ? (
        <Button className="mission-cta" onClick={onWin}>
          Complete mission
        </Button>
      ) : (
        <>
          <p>Point or drag toward the shard. Use ← and → to rotate the shield.</p>
          <div
            ref={board}
            className="shield-board game-board"
            tabIndex={0}
            role="group"
            aria-label="Shield controls"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault()
                aim(facing.current + ((e.key === "ArrowRight" ? 1 : -1) * TAU) / 24)
              }
            }}
            onPointerDown={pointer}
            onPointerMove={pointer}
          >
            <div className="crystal-core" style={{ opacity: 1 - hits * 0.12 }}>
              <RiShieldLine />
              <svg className="damage" viewBox="0 0 100 100" aria-hidden="true">
                {[
                  "M50 45 40 31 47 20 40 0",
                  "M50 45 64 39 79 49 100 44",
                  "M50 45 42 58 49 70 30 95",
                  "M50 45 36 44 21 54 0 52",
                  "M50 45 61 57 59 70 78 94",
                ]
                  .slice(0, hits)
                  .map((d) => (
                    <path key={d} d={d} />
                  ))}
              </svg>
            </div>
            <div className="shield-arc" ref={shield} />
            <div className="shard" ref={shard} title={threats[active].threat}>
              ◆
            </div>
          </div>
          <p>
            {threats[active].threat} · Core integrity {100 - hits * 20}%
          </p>
        </>
      )}
      <p role="status">{feedback}</p>
      {skillGroups.slice(0, Math.floor(blocked.length / 2)).map((g) => (
        <div key={g.group}>
          <strong>{g.group}</strong>
          <Chips items={g.items} />
        </div>
      ))}
    </div>
  )
}
