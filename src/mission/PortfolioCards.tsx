import {
  RiArrowRightUpLine,
  RiGithubLine,
  RiLinkedinBoxLine,
  RiInstagramLine,
  RiThreadsLine,
  RiFacebookCircleLine,
  RiSpotifyLine,
  RiSnapchatLine,
  RiWhatsappLine,
  RiMailLine,
} from "@remixicon/react"
import Image from "next/image"
import { ButtonLink } from "@/components/base/buttons/button"
import ChipField from "@/components/ChipField"
import { projectBySlug, type Project } from "@/data/projects"
import { CONTACT_EMAIL, LINKS_PAGE_URL, socials } from "@/data/site"
import {
  experience,
  skillGroups,
  education,
  honour,
  achievements,
  certifications,
  waysOfWorking,
} from "@/data/profile"

const icons = [
  RiGithubLine,
  RiLinkedinBoxLine,
  RiInstagramLine,
  RiThreadsLine,
  RiFacebookCircleLine,
  RiSpotifyLine,
  RiSnapchatLine,
  RiWhatsappLine,
]

export function External({ href, label, name = label }: { href: string; label: string; name?: string }) {
  return (
    <ButtonLink
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name + " (opens in new tab)"}
      trailingIcon={RiArrowRightUpLine}
      variant="secondary"
      className="rounded-full h-11 px-3"
    >
      {label}
    </ButtonLink>
  )
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li className="chip text-caption-1-medium" key={s}>
          {s}
        </li>
      ))}
    </ul>
  )
}

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <article className="paper-card project-card grid content-start gap-3 p-5" data-project={project.slug}>
      <h3 className="text-title-2-medium">{project.title}</h3>
      <p>{project.descriptor}</p>
      {!compact &&
        project.bullets.map((b) => (
          <p className="text-body-regular" key={b}>
            {b}
          </p>
        ))}
      <Chips items={compact ? project.stack.slice(0, 3) : project.stack} />
      <div className="flex flex-wrap gap-2">
        {project.liveUrl && (
          <External href={project.liveUrl} label="Live demo" name={project.title + " live demo"} />
        )}
        {project.repoUrl && (
          <External href={project.repoUrl} label="Code" name={project.title + " code"} />
        )}
      </div>
    </article>
  )
}

export function RoleCard({ role }: { role: (typeof experience)[number] }) {
  return (
    <article className="paper-card p-5 grid gap-2">
      <p className="eyebrow">
        {role.start} – {role.end}
        {role.concurrent && " · Concurrent"}
      </p>
      <h3 className="text-title-2-medium">{role.title}</h3>
      <p className="text-body-medium">
        {role.company} · {role.location}
      </p>
      {role.bullets.map((b) => (
        <p key={b}>{b}</p>
      ))}
      {role.title === "Software Engineer" && <ProjectCard project={projectBySlug("oddle-slackbot")} compact />}
    </article>
  )
}

export function Skills({ highlight = false }: { highlight?: boolean }) {
  const groups = skillGroups.map((g) => (
    <div key={g.group} className="paper-card p-5 grid content-start gap-3">
      <h3 className="text-headline-medium">{g.group}</h3>
      <Chips items={g.items} />
    </div>
  ))
  // The spring highlight is a classic-page effect; the mission recap renders this same component without it.
  return highlight ? <ChipField>{groups}</ChipField> : <div className="card-grid">{groups}</div>
}
export function Achievements({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "grid gap-4" : "grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3"}>
      {achievements.map((a) => (
        <article key={a.href} className="paper-card p-5 grid content-start gap-3">
          {!compact && (
            <Image
              src={a.image}
              alt={a.alt}
              width={a.width}
              height={a.height}
              unoptimized
              className="h-auto w-full rounded-xl border border-border"
            />
          )}
          <h4 className="text-title-2-medium">
            {a.title} · {a.result}
          </h4>
          <p className="text-body-regular">
            {a.event} · {a.date} · {a.location}
          </p>
          <p className="text-body-regular text-text-secondary">{a.issuer}</p>
          <div>
            <External href={a.href} label="View certificate" name={a.title} />
          </div>
        </article>
      ))}
    </div>
  )
}

export function Credentials() {
  return (
    <div className="grid gap-4">
      <ul className="grid gap-2">
        {certifications.map((c) => (
          <li className="credential" key={c}>
            {c}
          </li>
        ))}
      </ul>
      <p>Ways of working · {waysOfWorking}</p>
    </div>
  )
}
export function Education() {
  return (
    <div className="grid gap-3">
      {education
        .filter((e) => e.show)
        .map((e) => (
          <div key={e.title}>
            <h3 className="text-headline-medium">{e.title}</h3>
            <p>
              {e.school} · {e.dates}
            </p>
          </div>
        ))}
      <p>{honour}</p>
    </div>
  )
}
export function Network({ constellation = false }: { constellation?: boolean }) {
  return (
    <div className="grid gap-6 w-full">
      <div className="flex flex-wrap gap-2">
        <ButtonLink className="mission-cta" leadingIcon={RiMailLine} href={"mailto:" + CONTACT_EMAIL}>
          Email me
        </ButtonLink>
        <External href={socials[1].url} label="LinkedIn" />
        <External href={socials[0].url} label="GitHub" />
      </div>
      <h3 className="text-title-2-medium">Signal network</h3>
      <div className={constellation ? "signal-map" : "social-grid"}>
        {constellation && (
          <svg
            className="signal-lines"
            aria-hidden="true"
            viewBox="0 0 800 210"
            preserveAspectRatio="none"
          >
            <path d="M100 54 300 54 500 156 700 54 500 54 300 156 100 156 100 54 M500 156 700 156 700 54" />
          </svg>
        )}
        {socials.map((s, i) => {
          const Icon = icons[i]
          return (
            <a
              className="social-card"
              key={s.platform}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon aria-hidden="true" />
              <span>
                <strong>{s.platform}</strong>
                <small>
                  <bdi>{s.handle}</bdi> · {s.label}
                  <span className="sr-only"> (opens in new tab)</span>
                </small>
              </span>
            </a>
          )
        })}
      </div>
      <div>
        <External href={LINKS_PAGE_URL} label="All links" />
      </div>
    </div>
  )
}
