import Image from "next/image"
import { identity } from "@/data/site"
import RoleSwap from "@/components/RoleSwap"
import ScrollWords from "@/components/ScrollWords"
export default function Hero() {
  return (
    <section id="intro" className="classic-hero">
      <picture className="classic-art">
        <source media="(max-width: 759px)" srcSet="/mission/orbit-portrait.avif" />
        <Image src="/mission/orbit.webp" alt="" fill unoptimized loading="eager" fetchPriority="high" />
      </picture>
      <div className="classic-width">
        <p className="eyebrow">Timothy Lee Yung Yau · Petaling Jaya, Malaysia</p>
        <h1 className="display">
          I build with AI,
          <br />
          <em>and for AI.</em>
        </h1>
        <RoleSwap />
        <p>
          <ScrollWords text={identity.summary} />
        </p>
      </div>
    </section>
  )
}
