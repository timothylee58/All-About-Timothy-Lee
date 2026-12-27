import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"

// Wrangler also invokes its build hook for commands that don't change live traffic.
const { WRANGLER_COMMAND, WORKERS_CI, WORKERS_CI_BRANCH, WORKERS_CI_COMMIT_SHA: sha } = process.env
if (["dev", "types", "versions upload"].includes(WRANGLER_COMMAND)) process.exit(0)

if (WORKERS_CI !== "1" || WORKERS_CI_BRANCH !== "main" || !/^[a-f0-9]{40}$/.test(sha ?? "")) {
  throw new Error("Production deploys run only in Cloudflare Workers Builds from GitHub main.")
}

const buildId = readFileSync(".open-next/assets/BUILD_ID", "utf8").trim()
if (buildId !== sha) throw new Error(`Worker build ${buildId} does not match checkout ${sha}.`)

// Query GitHub directly. A queued build's local origin/main can already be stale.
const repository = "https://github.com/timothylee58/All-About-Timothy-Lee.git"
const refs = execFileSync("git", ["ls-remote", "--exit-code", repository, "refs/heads/main"], {
  encoding: "utf8",
  timeout: 30000,
})
const [main] = refs.split(/\s+/)
if (sha !== main) throw new Error(`Skipping stale build ${sha}. GitHub main is now ${main}.`)
console.log(`Verified production build from GitHub main at ${sha}`)
