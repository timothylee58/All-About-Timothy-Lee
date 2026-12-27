"use client"

import { useState, useRef, useEffect } from "react"
import { RiRestartLine, RiWindyLine } from "@remixicon/react"
import { Button } from "@/components/base/buttons/button"
import { Grain, Illustration } from "./Illustration"
import Ink from "./Ink"

const orders = [
  { tea: 1, roti: 2, request: "Teh tarik satu, roti canai dua!" },
  { tea: 2, roti: 1, request: "Dua teh tarik, satu roti canai!" },
  { tea: 2, roti: 3, request: "Tiga roti canai, dua teh tarik!" },
]
const speeds = ["Off", "Low", "High"]
const empty = { tea: 0, roti: 0 }

export default function AfterHours() {
  const [round, setRound] = useState(0)
  const [tray, setTray] = useState(empty)
  const [speed, setSpeed] = useState(1)
  const [cat, setCat] = useState(false)
  const [message, setMessage] = useState("")
  const timeout = useRef<number | undefined>(undefined)
  const order = orders[round]
  const served = tray.tea === order.tea && tray.roti === order.roti
  const finished = served && round === orders.length - 1

  useEffect(() => () => clearTimeout(timeout.current), [])

  function pet() {
    clearTimeout(timeout.current)
    setCat(true)
    timeout.current = window.setTimeout(() => setCat(false), 1650)
  }

  function add(item: keyof typeof empty) {
    if (served) return
    if (tray[item] >= order[item]) {
      setMessage(item === "tea" ? "Enough tea. Add the roti." : "Enough roti. Add the tea.")
      return
    }
    setMessage("")
    setTray((current) => ({ ...current, [item]: current[item] + 1 }))
  }
  function reset(next: number) {
    setTray(empty)
    setMessage("")
    setRound(next)
  }

  return (
    <section className="mk-night-shift">
      <div className="mk-restaurant" data-fan={speed} data-pet={cat || served || undefined}>
        <Grain />
        <div className="mk-tableau">
          <Illustration />
          <Button
            variant="ghost"
            className="mk-target mk-hit-tea"
            aria-label="Add a teh tarik"
            disabled={served}
            onClick={() => add("tea")}
          />
          <Button
            variant="ghost"
            className="mk-target mk-hit-roti"
            aria-label="Add a roti canai"
            disabled={served}
            onClick={() => add("roti")}
          />
          <Button
            variant="ghost"
            className="mk-target mk-hit-cat"
            aria-label="Pet the cat"
            onClick={pet}
          />
          <Button
            variant="ghost"
            className="mk-target mk-hit-fan"
            aria-label="Change fan speed"
            onClick={() => setSpeed((speed + 1) % 3)}
          />
        </div>
        {(cat || served) && (
          <span className="mk-miaow" role="status">
            {cat ? "Miaow!" : "Prrrr…"}
          </span>
        )}
        <Ink raining={false} />
      </div>
      <div className="mk-pad">
        <p className="mk-dates">
          Table {round + 1} of {orders.length}
        </p>
        <h2 lang="ms">“{order.request}”</h2>
        <p className="mk-prompt" role="status">
          {finished
            ? "All tables served. Terima kasih!"
            : served
              ? "Just right, boss!"
              : message || "Tap the glass and the roti to put the order together."}
        </p>
        <div className="mk-tray">
          <Button variant="ghost" disabled={served} onClick={() => add("tea")}>
            Teh tarik{" "}
            <b>
              {tray.tea} / {order.tea}
            </b>
          </Button>
          <Button variant="ghost" disabled={served} onClick={() => add("roti")}>
            Roti canai{" "}
            <b>
              {tray.roti} / {order.roti}
            </b>
          </Button>
        </div>
        <div className="mk-shift-controls">
          {served ? (
            <Button
              variant="ghost"
              className="mk-solid"
              onClick={() => reset((round + 1) % orders.length)}
            >
              {finished ? "Play again" : "Next table"}
            </Button>
          ) : (
            <Button
              variant="ghost"
              leadingIcon={RiRestartLine}
              disabled={tray.tea + tray.roti === 0}
              onClick={() => reset(round)}
            >
              Clear tray
            </Button>
          )}
          <Button variant="ghost" leadingIcon={RiWindyLine} onClick={() => setSpeed((speed + 1) % 3)}>
            Fan · {speeds[speed]}
          </Button>
        </div>
      </div>
      <noscript>The cat, fan and table game need JavaScript.</noscript>
    </section>
  )
}
