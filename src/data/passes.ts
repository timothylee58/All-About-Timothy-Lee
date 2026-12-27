import { projects } from "./projects"

type Pass = {
  name: string
  organisers: string
  detail: string
  kind: "build" | "registration"
  url: string
  project?: string
  note?: string
  posts?: { label: string; activity: string }[]
}

// A linked build and an event registration are different kinds of evidence.
// Public event listings only. No personal ticket URLs, check-in codes or attendee data.
function build(name: string, detail: string, slug: string, organisers: string): Pass {
  const project = projects.find((p) => p.slug === slug)
  if (!project?.repoUrl) throw new Error("Missing hackathon project " + slug)
  return {
    name,
    organisers,
    detail,
    kind: "build",
    url: project.repoUrl,
    project: project.title,
    note: project.descriptor,
  }
}
function registration(name: string, detail: string, event: string, organisers: string, posts?: Pass["posts"]): Pass {
  return { name, organisers, posts, detail, kind: "registration", url: "https://luma.com/" + event }
}

export const passes = [
  build("Meta Global AI Developer Hackathon", "Indie track", "rojak-lingo", "Meta"),
  build("Kiroween", "2026", "necrolegacy", "Kiro"),
  registration(
    "Codex Community Hackathon Singapore",
    "22 Dec 2026",
    "shipmas-with-codexsg",
    "Brian Chew, Teh Kim Wee, Sherry Jiang, Zane Chee, Kaelan Wan",
    [{ label: "View on LinkedIn", activity: "7541507315187826688" }],
  ),
  registration(
    "JustBuildLah with Gemini 4 for Everyone",
    "5 Dec 2026",
    "6k3jow8e",
    "Sherry Jiang, Adlin Zainal, Saad Hamid, AI Evenings, Ivan Leo, Thor Schaeff",
    [{ label: "View on LinkedIn", activity: "7537076358242353152" }],
  ),
  registration(
    "Road to DevFest Buildathon",
    "29 Nov 2026",
    "div5uj6f",
    "GDG George Town",
  ),
  registration(
    "Mini-Hack: How Many Waze to Get Navigation Right",
    "20 Nov 2026",
    "64vm5ekc",
    "Brendan Beh, Edward Low, Olivia Lim, Daniel Cerventus",
  ),
  registration(
    "Hacktoberfest ’26 Hack Day KL",
    "31 Oct 2026",
    "kracked-yvir",
    "Kracked Devs, Danial Hadi",
  ),
  registration(
    "Common Ground Makeathon",
    "11 Oct 2026",
    "yjffwqr2",
    "Carissa R. J., Tanisha Shaw, SQ Collective, Kian Seng Ng",
    [
      { label: "My LinkedIn recap", activity: "7515705362197696512" },
      { label: "Team post on LinkedIn", activity: "7515652557554241536" },
    ],
  ),
]
