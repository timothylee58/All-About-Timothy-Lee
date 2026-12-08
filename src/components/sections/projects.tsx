import FlipText from "@/components/FlipText"
import ProjectGrid from "@/components/ProjectGrid"
import { projects } from "@/data/projects"
import { ProjectCard } from "@/mission/PortfolioCards"
export default function Projects({ children }: { children?: React.ReactNode }) {
  return (
    <section id="projects" className="classic-section">
      <p className="eyebrow">Horizon</p>
      <h2>
        <FlipText>Projects</FlipText>
      </h2>
      <ProjectGrid
        projects={projects.map(({ slug, title, descriptor, stack, preview }) => ({ slug, title, descriptor, stack, preview }))}
      >
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </ProjectGrid>
      <h3 id="flight-log" className="text-title-1-medium">Flight log</h3>
      {children}
    </section>
  )
}
