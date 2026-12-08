import { publicCalendar } from "./public-calendar"

import type { ContributionDay } from "@/components/ui/contribution-skyline"
import { CALENDAR_QUERY, parseCalendar } from "@/lib/github-calendar"

// Both views use the same calendar and fall back explicitly when GitHub is unavailable.
export async function getContributions(login: string): Promise<ContributionDay[] | null> {
  const cached = calendars.get(login)
  if (cached && Date.now() < cached.until) return cached.days
  const days = await fetchContributions(login)
  if (days) calendars.set(login, { days, until: Date.now() + 3600_000 })
  return days
}

const calendars = new Map<string, { days: ContributionDay[]; until: number }>()

async function fetchContributions(login: string): Promise<ContributionDay[] | null> {

  const token = process.env.GITHUB_TOKEN
  try {
    if (!token) return await publicCalendar(login)
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "all-about-timothy-lee" },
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
