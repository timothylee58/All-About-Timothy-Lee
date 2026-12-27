import type { Metadata } from "next"
import { RiDownload2Line, RiArrowRightUpLine } from "@remixicon/react"
import { ButtonLink } from "@/components/base/buttons/button"
import Link from "next/link"
import { Wordmark } from "@/mamak/Lettering"
import { CONTACT_EMAIL, LINKEDIN_URL, socials } from "@/data/site"
import { RESUME_PDF, resume } from "@/data/resume"

const title = "Resume — " + resume.name
const description = resume.headline + ". " + resume.summary.slice(0, 140) + "…"
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/resume" },
  openGraph: {
    title,
    description,
    type: "profile",
    images: [{ url: "/mamak/midnight-mamak.jpg", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/mamak/midnight-mamak.jpg"] },
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-4 border-b border-separator-border pb-8">
      <h2 id={id} className="text-headline-medium">
        {title}
      </h2>
      {children}
    </section>
  )
}

export default function ResumePage() {
  return (
    <div className="mk-paper">
      <header className="mk-mast">
        <Wordmark />
        <Link className="mk-inline" href="/classic">Full portfolio</Link>
      </header>
      <main className="max-w-4xl grid gap-8 px-4 py-12 sm:px-8">
        <header className="grid gap-3">
          <p className="text-headline-medium">Resume</p>
          <h1 className="text-title-1-medium">{resume.name}</h1>
          <p className="text-headline-medium">{resume.headline}</p>
          <p className="text-body-regular text-text-secondary">
            {resume.location} ·{" "}
            <a href={"mailto:" + CONTACT_EMAIL} className="underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>{" "}
            ·{" "}
            <a href={socials[0].url} className="underline underline-offset-4" rel="noopener noreferrer">
              GitHub
            </a>{" "}
            ·{" "}
            <a href={LINKEDIN_URL} className="underline underline-offset-4" rel="noopener noreferrer">
              LinkedIn
            </a>
          </p>
          <div className="flex flex-wrap gap-2">
            <ButtonLink
              href={RESUME_PDF}
              download
              leadingIcon={RiDownload2Line}
              variant="secondary"
              className="rounded-full h-11 px-4"
            >
              Download PDF
            </ButtonLink>
          </div>
        </header>

        <Block id="summary" title="Summary">
          <p className="text-body-regular">{resume.summary}</p>
        </Block>

        <Block id="experience" title="Experience">
          {resume.experience.map((role) => (
            <article key={role.title + role.period} className="grid gap-2">
              <h3 className="text-headline-medium">
                {role.title} <span className="text-text-secondary">— {role.company}</span>
              </h3>
              <p className="text-caption-1-medium text-text-tertiary">
                {role.period}
                {"note" in role && role.note ? " · " + role.note : ""}
              </p>
              <ul className="grid list-disc gap-1 ps-5 text-body-regular">
                {role.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </Block>

        <Block id="projects" title="Projects">
          {resume.projects.map((p) => (
            <article key={p.name} className="grid gap-2">
              <h3 className="text-headline-medium">
                {p.name} <span className="text-text-secondary">— {p.descriptor}</span>
              </h3>
              {"url" in p && p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1 text-caption-1-medium underline underline-offset-4"
                >
                  {p.urlLabel}
                  <RiArrowRightUpLine aria-hidden="true" className="size-4" />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              )}
              <p className="text-body-2-regular">{p.stack.join(" · ")}</p>
              <ul className="grid list-disc gap-1 ps-5 text-body-regular">
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </Block>

        <Block id="skills" title="Technical skills">
          <dl className="grid gap-3">
            {resume.skills.map((s) => (
              <div key={s.group} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                <dt className="text-body-medium">{s.group}</dt>
                <dd className="text-body-regular text-text-secondary">{s.items}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block id="education" title="Education">
          {resume.education.map((e) => (
            <p key={e.title} className="text-body-regular">
              <strong className="text-body-medium">{e.title}</strong>, {e.school} · {e.period}
            </p>
          ))}
          <h3 className="text-body-medium">Certifications</h3>
          <p className="text-body-2-regular">{resume.certifications.join(" · ")}</p>
          <h3 className="text-body-medium">Languages</h3>
          <p className="text-body-2-regular">{resume.languages.join(" · ")}</p>
        </Block>
      </main>
    </div>
  )
}
