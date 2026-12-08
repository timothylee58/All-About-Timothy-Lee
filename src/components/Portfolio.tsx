import About from "@/components/sections/about"
import Contact from "@/components/sections/contact"
import Hero from "@/components/sections/hero"
import Projects from "@/components/sections/projects"
import FlightLog from "@/components/FlightLog"
import { GITHUB_LOGIN } from "@/data/site"
import { getContributions } from "@/lib/github-contributions"
import ClassicNav from "@/components/ClassicNav"
import SiteFooter from "@/components/site-footer"
import Ticker from "@/components/Ticker"
import MissionShell from "@/mission/MissionShell"

export default async function Portfolio({ classicOnly = false }: { classicOnly?: boolean }) {
  const contributions = await getContributions(GITHUB_LOGIN)
  const flightLog = <FlightLog days={contributions} />
  const classicFlightLog = <FlightLog days={contributions} scrub />
  const content = (
    <>
      <main className="curtain-main">
        <Hero />
        <Ticker />
        <Projects>{classicFlightLog}</Projects>
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
  if (classicOnly)
    return (
      <div id="classic-view" className="classic">
        <ClassicNav />
        {content}
      </div>
    )
  return <MissionShell flightLog={flightLog}>{content}</MissionShell>
}
