import { identity } from "@/data/site"
import { Network } from "@/mission/PortfolioCards"
export default function Contact() {
  return (
    <section id="contact" className="classic-section">
      <p className="eyebrow">Contact</p>
      <h2>Ready to build something together?</h2>
      <p>{identity.status}</p>
      <Network />
    </section>
  )
}
