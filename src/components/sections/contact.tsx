import FlipText from "@/components/FlipText"
import ScrollWords from "@/components/ScrollWords"
import { identity } from "@/data/site"
import { Network } from "@/mission/PortfolioCards"
export default function Contact() {
  return (
    <section id="contact" className="classic-section">
      <p className="eyebrow">Contact</p>
      <h2>
        <FlipText>Ready to build something together?</FlipText>
      </h2>
      <p>
        <ScrollWords text={identity.status} />
      </p>
      <Network />
    </section>
  )
}
