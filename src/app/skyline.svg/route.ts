import { getContributions } from "@/lib/github-contributions"
import { GITHUB_LOGIN } from "@/data/site"
import { connection } from "next/server"

export async function GET() {
  await connection()
  const days = await getContributions(GITHUB_LOGIN)
  if (!days?.length) return new Response("Contribution calendar unavailable", { status: 503 })
  const first = new Date(days[0].date).getUTCDay()
  const towers = days.map(({ count }, i) => {
    const week = Math.floor((first + i) / 7)
    const day = (first + i) % 7
    const x = 85 + week * 14 - day * 10
    const y = 122 + week * 0.8 + day * 5
    const height = Math.min(92, 2 + Math.log2(count + 1) * 12)
    const top = y - height
    return `<g transform="translate(${x} ${top})"><path fill="var(--wall)" d="M0 0l13 1v${height}l-13 -1z"/><path fill="var(--ink)" d="M13 1l-9 5v${height}l9 -5z"/><path fill="var(${count ? "--roof" : "--paper"})" d="M0 0l9 -5 13 1 -9 5z"/></g>`
  })
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 220" style="--ink:rgb(12 62 31);--wall:rgb(65 107 73);--roof:rgb(183 199 129);--paper:rgb(248 231 197)"><title>Timothy Lee's GitHub contribution skyline through ${days.at(-1)?.date}</title>${towers.join("")}</svg>`
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=3600" } })
}
