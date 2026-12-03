import { publicCalendar } from "./public-calendar"
import { cacheLife } from "next/cache"

import type { ContributionDay } from "@/components/ui/contribution-skyline"
import { CALENDAR_QUERY, parseCalendar } from "@/lib/github-calendar"

// Both views use the same calendar and fall back explicitly when GitHub is unavailable.
export async function getContributions(login: string): Promise<ContributionDay[] | null> {
  "use cache"
  cacheLife("hours")

  const token = process.env.GITHUB_TOKEN
  try {
    if (!token) return await publicCalendar(login)
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "mission-timothy" },
      body: JSON.stringify({ query: CALENDAR_QUERY, variables: { login } }),
    })
    if (!res.ok) {
      console.warn(`[contributions] GitHub responded ${res.status}; showing sample data`)
      return null
    }

    const result = parseCalendar(await res.json())
    if (!result.ok) {
      console.warn(`[contributions] ${result.reason}; showing sample data`)
      return null
    }
    return result.days
  } catch (err) {
    console.warn("[contributions] request failed; showing sample data", err instanceof Error ? err.message : err)
    return null
  }
}
