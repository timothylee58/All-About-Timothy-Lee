// GitHub pairs each calendar cell with an English tooltip containing the exact count.
export async function publicCalendar(login: string) {
  const response = await fetch(`https://github.com/users/${encodeURIComponent(login)}/contributions`, {
    headers: { "Accept-Language": "en", "User-Agent": "all-about-timothy-lee" },
  })
  if (!response.ok) throw new Error(`Public calendar returned ${response.status}`)
  const html = await response.text()
  const days = new Map<string, string>()
  for (const [tag] of html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)) {
    const date = tag.match(/data-date="([\d-]+)"/)?.[1]
    const id = tag.match(/\bid="([^"]+)"/)?.[1]
    if (date && id) days.set(id, date)
  }
  const counts = []
  for (const [, id, value] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>(No|[\d,]+) contributions? on /gi)) {
    const date = days.get(id)
    if (date) counts.push({ date, count: value === "No" ? 0 : Number(value.replaceAll(",", "")) })
  }
  if (counts.length < 365 || counts.length !== days.size) throw new Error("Incomplete public contribution calendar")
  return counts.sort((a, b) => a.date.localeCompare(b.date))
}
