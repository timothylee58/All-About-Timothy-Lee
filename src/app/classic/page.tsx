import Link from "next/link"
import { Suspense } from "react"
import { RiCloseLine } from "@remixicon/react"
import { ButtonLink } from "@/components/base/buttons/button"
import ContributionLog from "@/components/ContributionLog"
import {
  achievements,
  certifications,
  education,
  experience,
  honour,
  languages,
  skillGroups,
  threats,
} from "@/data/profile"
import { projects } from "@/data/projects"
import { CONTACT_EMAIL, GITHUB_LOGIN, identity, LINKS_PAGE_URL, SITE_URL, socials } from "@/data/site"
import { getContributions } from "@/lib/github-contributions"
import { Vignette } from "@/mamak/Illustration"
import { Wordmark } from "@/mamak/Lettering"

export const dynamic = "force-dynamic"
export const metadata = {
  title: "Full portfolio",
  ...(SITE_URL ? { alternates: { canonical: "/classic" } } : {}),
}

async function Contributions() {
  return <ContributionLog days={await getContributions(GITHUB_LOGIN)} />
}

// This continuous, server-rendered reading view also preserves shared section URLs.
export default function FullPortfolio() {
  return (
    <div className="mk-paper mk-cv">
      <header className="mk-mast">
        <Wordmark />
        <nav aria-label="Full portfolio">
          <a href="#projects">Projects</a>
          <a href="#about">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <ButtonLink
          href="/"
          className="mk-close"
          variant="ghost"
          aria-label="Back to the mamak"
          iconOnly
          leadingIcon={RiCloseLine}
        />
      </header>
      <main id="intro">
        <div className="mk-chapter">
          <div>
            <h1>Timothy Lee</h1>
            <p>{identity.summary}</p>
            <div className="mk-sources">
              <Link href="/resume">Résumé</Link>
              <a href={"mailto:" + CONTACT_EMAIL}>Email me</a>
              {socials.slice(0, 2).map((s) => (
                <a key={s.platform} href={s.url}>
                  {s.platform}
                </a>
              ))}
            </div>
          </div>
          <div className="mk-emblem">
            <Vignette kind="mug" />
          </div>
        </div>
        <section id="projects">
          <h2>Things I’ve built</h2>
          {projects.map((p) => {
            const live = p.slug === "this-portfolio-contribution-skyline" ? "#flight-log" : p.liveUrl
            return (
              <article key={p.slug}>
                <div>
                  <h3>{p.title}</h3>
                  <p className="mk-dates">{p.stack.join(" / ")}</p>
                </div>
                <div>
                  <p>
                    <strong>{p.descriptor}</strong>
                  </p>
                  {p.bullets.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  <div className="mk-sources">
                    {live && (
                      <a aria-label={p.title + " live demo"} href={live}>
                        View live
                      </a>
                    )}
                    {p.repoUrl && (
                      <a aria-label={p.title + " repository"} href={p.repoUrl}>
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </section>
        <section id="flight-log">
          <h2>Contribution skyline</h2>
          <Suspense fallback={<p>Loading the GitHub calendar…</p>}>
            <Contributions />
          </Suspense>
          <a className="mk-inline" href={socials[0].url}>
            My activity on GitHub
          </a>
        </section>
        <section id="about">
          <h2>My journey</h2>
          {experience.toReversed().map((role) => (
            <article key={role.title}>
              <div>
                <h3>{role.company}</h3>
                <p className="mk-dates">
                  {role.start} – {role.end}
                </p>
              </div>
              <div>
                <p>
                  <strong>{role.title}</strong>
                  {role.concurrent && " (concurrent)"}
                </p>
                {role.bullets.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </article>
          ))}
        </section>
        <section>
          <h2>Education</h2>
          {education
            .filter((e) => e.show)
            .map((e) => (
              <article key={e.title}>
                <div>
                  <h3>{e.school}</h3>
                  <p className="mk-dates">{e.dates}</p>
                </div>
                <p>{e.title}</p>
              </article>
            ))}
          <p>{honour}</p>
        </section>
        <section id="achievements">
          <h2>Hackathon certificates</h2>
          {achievements.map((award) => (
            <article key={award.href}>
              <h3>{award.event}</h3>
              <div>
                <p>{award.result} · {award.date}</p>
                <a className="mk-inline" href={award.href}>{award.title}</a>
              </div>
            </article>
          ))}
        </section>
        <section id="skills">
          <h2>Skills and languages</h2>
          {skillGroups.map((g) => (
            <article key={g.group}>
              <h3>{g.group}</h3>
              <p>{g.items.join(", ")}</p>
            </article>
          ))}
          <article>
            <h3>Languages</h3>
            <p>{languages.join(", ")}</p>
          </article>
          <article>
            <h3>Certifications</h3>
            <ul>
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </article>
          <details>
            <summary>Safeguards in my projects</summary>
            {threats.map((t) => (
              <article key={t.threat}>
                <h3>{t.threat}</h3>
                <p>
                  {t.defence} ({t.project})
                </p>
              </article>
            ))}
          </details>
        </section>
        <section id="contact">
          <h2>Let’s connect</h2>
          <p>{identity.status}</p>
          <div className="mk-sources">
            <a href={"mailto:" + CONTACT_EMAIL}>Email</a>
            {socials.map((s) => (
              <a key={s.platform} href={s.url}>
                {s.platform}
              </a>
            ))}
            <a href={LINKS_PAGE_URL}>All links</a>
          </div>
          <Link className="mk-inline" href="/">
            Back to the mamak
          </Link>
        </section>
      </main>
    </div>
  )
}
