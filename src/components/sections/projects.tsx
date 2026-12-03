import { projects } from "@/data/projects"
import { ProjectCard } from "@/mission/PortfolioCards"
export default function Projects({ children }: { children?: React.ReactNode }) {
  return (
    <section id="projects" className="classic-section">
      <p className="eyebrow">Horizon</p>
      <h2>Projects</h2>
      <div className="card-grid">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      <h3 id="flight-log" className="text-title-1-medium">Flight log</h3>
      {children}
    </section>
  )
}
