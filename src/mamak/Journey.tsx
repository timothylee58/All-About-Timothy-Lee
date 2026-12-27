"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/base/buttons/button"
import { education, experience, honour } from "@/data/profile"
import { Vignette } from "./Illustration"

const stationNames: Record<string, string> = {
  "Scacom Technology Sdn Bhd": "Scacom",
  "Easy Rooms Management Sdn Bhd": "Easy Rooms",
  "Forest Interactive Foundation": "TechHive",
  "Self-directed": "Independent",
}
const stops = Array.from(new Set(experience.map((job) => job.company))).map((company) => {
  const roles = experience.filter((job) => job.company === company).reverse()
  return { company, roles, label: stationNames[company] ?? company, year: roles[roles.length - 1].start }
})

export default function Journey() {
  const [stop, setStop] = useState(stops.length - 1)
  const { company, roles } = stops[stop]
  return (
    <section className="mk-journey">
      <nav aria-label="Career stops" className="mk-rail">
        <div className="mk-tracks">
          <div style={{ left: (stop / (stops.length - 1)) * 100 + "%" }} className="mk-carriage">
            <Vignette kind="train" />
          </div>
        </div>
        {stops.map(({ label, year }, i) => (
          <Button variant="ghost" key={label} aria-pressed={i === stop} onClick={() => setStop(i)}>
            <span className="mk-stop" aria-hidden="true" />
            <span className="mk-full-stop">{label}</span>
            <span className="mk-compact-stop">{label === "Independent" ? "Solo" : label === "TechHive" ? "Hive" : label}</span>
            <small>{year}</small>
          </Button>
        ))}
      </nav>
      <div className="mk-station">
        <article aria-live="polite">
          <div key={company} className="mk-arrive">
            <h2>{company}</h2>
            {roles.map((r) => (
              <div className="mk-job" key={r.title}>
                <p className="mk-dates">
                  {r.start} – {r.end}
                  {r.concurrent && " · concurrent role"}
                </p>
                <h3>{r.title}</h3>
                {r.bullets.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            ))}
          </div>
        </article>
        <aside>
          <h2>Education</h2>
          {education
            .filter((e) => e.show)
            .map((e) => (
              <div className="mk-school" key={e.title}>
                <h3>{e.title}</h3>
                <p>{e.school}</p>
                <p className="mk-dates">{e.dates}</p>
              </div>
            ))}
          <p>{honour}</p>
          <Link className="mk-inline" href="/classic#about" prefetch={false}>
            Full CV and skills
          </Link>
        </aside>
      </div>
    </section>
  )
}
