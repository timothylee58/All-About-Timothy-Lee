import { certificates } from "./profile"
import { projects } from "./projects"

type Certificate = (typeof certificates)[keyof typeof certificates]

export type Pass = {
  name: string
  organisers: string
  detail: string
  url: string
  project?: string
  note?: string
  posts?: { label: string; activity: string }[]
} & (
  | { kind: "build" | "registration" }
  | {
      kind: "certificate"
      result: string
      linkLabel: string
      documents: { certificate: Certificate; label: string }[]
    }
)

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
function registration(
  name: string,
  detail: string,
  event: string,
  organisers: string,
  posts?: Pass["posts"],
): Pass {
  return { name, organisers, posts, detail, kind: "registration", url: "https://luma.com/" + event }
}

export const passes: Pass[] = [
  {
    kind: "certificate",
    name: certificates.chubbChampion.event,
    result: certificates.chubbChampion.result,
    detail: "15 Dec 2026 · Kuala Lumpur",
    organisers: certificates.chubbChampion.issuer,
    project: "Café Cover",
    note: "Insurance quotes for small café owners.",
    documents: [
      { certificate: certificates.chubbChampion, label: "Champion PDF" },
      { certificate: certificates.chubbParticipation, label: "Participation PDF" },
    ],
    linkLabel: "My LinkedIn recap",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7539352017656295424/",
  },
  {
    kind: "certificate",
    name: "Tencent Cloud Hackathon 2026",
    result: "AI Agent Track",
    detail: "Singapore",
    organisers: "Tencent Cloud and AI Singapore",
    project: "Verdant",
    note: "Expert knowledge transfer for building operations.",
    documents: [{ certificate: certificates.tencentCloud, label: "Certificate of achievement" }],
    linkLabel: "Organiser’s LinkedIn post",
    url: "https://www.linkedin.com/posts/ai-can-do-it-tencent-cloud-hackathon-ugcPost-7524026254858207232-eeYX/",
  },
  build("Meta Global AI Developer Hackathon", "Indie track", "rojak-lingo", "Meta"),
  build("Kiroween", "2026", "necrolegacy", "Kiro"),
  build("seKODlah TecHive Hackathon", "16–18 May 2026", "bajet-buddy", "Forest Interactive Foundation"),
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
  registration("Road to DevFest Buildathon", "29 Nov 2026", "div5uj6f", "GDG George Town"),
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
