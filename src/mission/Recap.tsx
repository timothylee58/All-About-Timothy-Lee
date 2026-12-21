"use client"

import { useState } from "react"
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react"
import { Button } from "@/components/base/buttons/button"
import { worlds } from "@/data/mission"
import { projectBySlug, projects } from "@/data/projects"
import { experience, languages } from "@/data/profile"
import { socials } from "@/data/site"
import { Achievements, Chips, Credentials, External, ProjectCard, RoleCard, Skills } from "./PortfolioCards"

export function Recap({
  world,
  flightLog,
  done,
}: {
  world: number
  flightLog: React.ReactNode
  done: () => void
}) {
  const [page, setPage] = useState(0)
  const w = worlds[world]
  const cards = [
    [
      <p key="intro">NakTahu AI is a live trilingual answer engine with a CI quality gate.</p>,
      <div key="builds" className="grid gap-4">
        <div className="card-grid">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} compact />
          ))}
        </div>
        <h3 className="text-title-1-medium">Flight log</h3>
        {flightLog}
      </div>,
      <External key="github" href={socials[0].url} label="github.com/timothylee58 · code" />,
    ],
    [
      <div key="arc" className="grid gap-3">
        <p>Scacom → Easy Rooms → EasyEat → Oddle → Independent</p>
        <details>
          <summary className="role-log-toggle">View all eight roles</summary>
          <div className="grid gap-3">
            {experience.map((role) => (
              <RoleCard key={role.title} role={role} />
            ))}
          </div>
        </details>
      </div>,
      <div key="proof">
        <p>Redis TTL caching cut external API calls by 60% · 6+ months, zero downtime on Render.</p>
        <ProjectCard project={projectBySlug("oddle-slackbot")} compact />
      </div>,
      <External key="linkedin" href={socials[1].url} label="Timothy Lee Yung Yau · career" />,
    ],
    [
      <Skills key="skills" />,
      <Achievements key="achievements" compact />,
      <Credentials key="credentials" />,
      <Chips key="languages" items={languages} />,
    ],
  ]
  return (
    <div className="grid gap-5">
      <p className="eyebrow">{w.name} · Mission recap</p>
      <h2>{w.recap[page]}</h2>
      <div>{cards[world][page]}</div>
      <div className="flex flex-wrap gap-3 items-center">
        <Button
          variant="secondary"
          disabled={page === 0}
          iconOnly
          leadingIcon={RiArrowLeftLine}
          aria-label="Previous recap card"
          className="round-control"
          onClick={() => setPage(page - 1)}
        />
        <div className="flex">
          {w.recap.map((label, i) => (
            <Button
              key={label}
              variant="ghost"
              className="recap-dot"
              aria-label={label}
              aria-current={i === page ? "step" : undefined}
              onClick={() => setPage(i)}
            >
              <span />
            </Button>
          ))}
        </div>
        <Button
          className="mission-cta"
          trailingIcon={RiArrowRightLine}
          onClick={() => (page < 2 ? setPage(page + 1) : done())}
        >
          {page < 2 ? "Next card" : "Continue flight"}
        </Button>
      </div>
    </div>
  )
}
