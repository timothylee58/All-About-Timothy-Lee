import { skillGroups } from "@/data/profile"

const items = [...new Set(skillGroups.flatMap((g) => g.items))]

// Two identical lanes; the track slides left by exactly one lane, so the loop is seamless. Pure CSS.
export default function Ticker() {
  return (
    <div className="ticker">
      <div className="ticker-track">
        <ul aria-label="Technology stack">
          {items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <ul aria-hidden="true">
          {items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
