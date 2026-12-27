import { projects } from "../src/data/projects.ts"

const urls = [
  ...new Set(projects.flatMap((p) => [p.liveUrl, p.repoUrl]).filter((u): u is string => !!u)),
]
async function check(url: string) {
  let detail = ""
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(25000),
        headers: { "User-Agent": "TimothyLee-LinkCheck/1.0" },
      })
      await response.body?.cancel()
      if (response.ok) {
        console.log(response.status, url)
        return true
      }
      detail = String(response.status)
      if (response.status < 500 && response.status !== 429) break
    } catch (error) {
      detail = String(error)
    }
    if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 1500 * (attempt + 1)))
  }
  console.error(detail, url)
  return false
}
const results = await Promise.all(urls.map(check))
if (results.includes(false)) process.exitCode = 1
