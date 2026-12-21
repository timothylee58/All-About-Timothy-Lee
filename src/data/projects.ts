import { SITE_URL } from "./site.ts"

export type Project = {
  slug: string
  title: string
  descriptor: string
  bullets: string[]
  stack: string[]
  liveUrl: string | null
  repoUrl: string | null
  featured: boolean
  source: "resume" | "repo"
  /** Optional screenshot (path under /public) for the floating preview window. Falls back to a text card. */
  preview?: string
}

export const projects: Project[] = [
  {
    slug: "naktahu-ai",
    title: "NakTahu AI",
    descriptor: "Trilingual answer engine with verified citations.",
    bullets: [
      "A five-node LangGraph pipeline streams answers in Bahasa Malaysia, English and Mandarin. ILMU is the primary model, with Claude as fallback.",
      "Hybrid dense and BM25 retrieval, verified citations, injection scanning and a confidence gate protect answers. A CI evaluation gate checks faithfulness and temporal accuracy.",
    ],
    stack: ["LangGraph", "FastAPI", "pgvector", "Next.js 15"],
    liveUrl: "https://naktahu.my",
    repoUrl: "https://github.com/timothylee58/naktahu-AI",
    featured: true,
    source: "resume",
  },
  {
    slug: "auditsys-ai",
    title: "AuditSys AI",
    descriptor: "Governed document-intelligence assistant.",
    bullets: [
      "Every answer cites retrieved passages. Thin evidence ends in a refusal.",
      "Presidio redacts PII. A SHA-256 hash-chained audit log, per-user permissions and a human review queue safeguard documents.",
      "Bicep defines the Azure Container Apps infrastructure. CI runs ruff, pytest and dependency audits.",
    ],
    stack: ["FastAPI", "LangGraph", "pgvector", "Next.js 15", "Azure Container Apps"],
    liveUrl: null,
    repoUrl: "https://github.com/timothylee58/auditsys-ai",
    featured: true,
    source: "resume",
  },
  {
    slug: "beattraffic-kl",
    title: "BeatTraffic KL",
    descriptor: "Rail ridership forecasting for Klang Valley.",
    bullets: [
      "Trained on real DOSM Rapid Rail data from 91 stations using a chronological split. Exported to ONNX.",
      "Test MAE was 706 riders/day against 1,748 for yesterday’s value, about 60% lower. MAPE was 16.9%.",
    ],
    stack: ["LightGBM", "scikit-learn", "ONNX"],
    liveUrl: "https://beatkl-transit-web.onrender.com",
    repoUrl: "https://github.com/timothylee58/beattraffic-kl",
    featured: true,
    source: "resume",
  },
  {
    slug: "necrolegacy",
    title: "NecroLegacy",
    descriptor: "Digital autopsy workbench for legacy data and documents.",
    bullets: [
      "A five-node pipeline reads fixed-width or COBOL dumps, copybooks and photographed tables. It infers schemas, scores outliers with Isolation Forest and generates a FastAPI wrapper.",
      "Built for Kiroween 2026 with a Three.js Autopsy Table, Vision X-Ray overlay and Kiro MCP server.",
    ],
    stack: [
      "Next.js 15",
      "Three.js",
      "FastAPI",
      "LangGraph",
      "scikit-learn",
      "OpenCV",
      "pgvector",
      "Redis",
    ],
    liveUrl: "https://necrolegacy-web.onrender.com",
    repoUrl: "https://github.com/timothylee58/NecroLegacy",
    featured: true,
    source: "repo",
  },
  {
    slug: "rojak-lingo",
    title: "Rojak-Lingo",
    descriptor: "Open benchmark for Malaysian code-switching.",
    bullets: [
      "300 hand-verified gold items cover normalization, intent, instruction following and translation across English, Bahasa Malaysia, Mandarin, Cantonese and Manglish.",
      "A public leaderboard and LoRA fine-tune built for the Meta Global AI Developer Hackathon indie track.",
    ],
    stack: ["Python", "QLoRA on Modal", "vLLM", "Next.js"],
    liveUrl: "https://timothylee58.github.io/rojak-lingo/",
    repoUrl: "https://github.com/timothylee58/rojak-lingo",
    featured: true,
    source: "repo",
  },
  {
    slug: "switchboard",
    title: "Switchboard",
    descriptor: "Governed multi-agent orchestration framework.",
    bullets: [
      "Supervisor-delegation agents run behind a governance layer with human-in-the-loop approval gates and audit logs.",
      "An eval harness, LangSmith observability and GitHub Actions CI keep it honest. 15 of 15 tests pass.",
    ],
    stack: ["LangGraph", "Next.js 15"],
    liveUrl: "https://switchboard.timothylee-lyy.workers.dev",
    repoUrl: null,
    featured: true,
    source: "resume",
  },
  {
    slug: "vidstega",
    title: "VidStega",
    descriptor: "Video steganography with error correction.",
    bullets: ["AES-256-GCM and Reed-Solomon coding preserve 99.9% data integrity up to 1440p."],
    stack: ["FastAPI", "Celery", "Redis", "OpenCV"],
    liveUrl: "https://video-steganograhy-using-lsb-web-app.fly.dev",
    repoUrl: "https://github.com/timothylee58/Video-Steganograhy-using-LSB-Web-App",
    featured: false,
    source: "resume",
  },
  {
    slug: "bajet-buddy",
    title: "Bajet Buddy",
    descriptor: "AI finance assistant for everyday expenses.",
    bullets: ["An agent handles natural-language expense queries, categorisation and anomaly flags."],
    stack: ["LangGraph", "FastAPI", "Next.js 15", "Plaid"],
    liveUrl: "https://bajet-buddy.netlify.app",
    repoUrl: "https://github.com/timothylee58/bajet-buddy",
    featured: false,
    source: "resume",
  },
  {
    slug: "oddle-slackbot",
    title: "Oddle Slackbot",
    descriptor: "Weather and traffic alerts for delivery operations.",
    bullets: [
      "Automated delivery alerts across Malaysia, Singapore and Hong Kong. Redis TTL caching cut external API calls by 60%, with exponential backoff and fallback to stale data.",
    ],
    stack: ["Node.js", "Express", "Slack Web API", "node-cron", "Redis"],
    liveUrl: "https://slackbot-project-iu6tsq.fly.dev",
    repoUrl: "https://github.com/timothylee58/SlackBot-Project",
    featured: false,
    source: "resume",
  },
  {
    slug: "this-portfolio-contribution-skyline",
    title: "This portfolio / Contribution Skyline",
    descriptor: "A year of GitHub activity as an interactive skyline.",
    bullets: ["A canvas morphs a year of GitHub activity from a heat map into an isometric 3D skyline."],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: SITE_URL,
    repoUrl: "https://github.com/timothylee58/All-About-Timothy-Lee",
    featured: false,
    source: "repo",
  },
]

export function projectBySlug(slug: string): Project {
  const project = projects.find((p) => p.slug === slug)
  if (!project) throw new Error("Unknown project: " + slug)
  return project
}
