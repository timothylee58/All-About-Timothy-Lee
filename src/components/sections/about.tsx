import FlipText from "@/components/FlipText"
import { experience, languages, threats } from "@/data/profile"
import { Achievements, RoleCard, Education, Credentials, Skills, Chips } from "@/mission/PortfolioCards"
export default function About() {
  const companies = [...new Set(experience.map((r) => r.company).reverse())]
  return (
    <>
      <section id="about" className="classic-section">
        <p className="eyebrow">Dusk</p>
        <h2>
          <FlipText>Experience</FlipText>
        </h2>
        {companies.map((company) => (
          <div key={company} className="grid gap-3">
            <h3 className="text-title-1-medium">{company}</h3>
            {experience
              .filter((r) => r.company === company)
              .reverse()
              .map((r) => (
                <RoleCard key={r.title} role={r} />
              ))}
          </div>
        ))}
        <h3 className="text-title-1-medium">Education & honours</h3>
        <Education />
        <h3 className="text-title-1-medium">Achievements</h3>
        <Achievements />
      </section>
      <section id="skills" className="classic-section">
        <p className="eyebrow">Space</p>
        <h2>
          <FlipText>Skills & AI safety</FlipText>
        </h2>
        <Skills highlight />
        <h3 className="text-title-1-medium">Safeguards in practice</h3>
        <dl className="card-grid">
          {threats.map((t) => (
            <div key={t.threat} className="paper-card p-5">
              <dt className="text-headline-medium">{t.threat}</dt>
              <dd>
                {t.defence} · {t.project}
              </dd>
            </div>
          ))}
        </dl>
        <h3 className="text-title-1-medium">Certifications</h3>
        <Credentials />
        <h3 className="text-title-1-medium">Languages</h3>
        <Chips items={languages} />
      </section>
    </>
  )
}
