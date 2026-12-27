export const RESUME_PDF = "/Timothy_Lee_Resume_AI_Engineer.pdf"

export const resume = {
  name: "Timothy Lee Yung Yau",
  headline: "Full-Stack AI Engineer | LLM, RAG & Agent Systems",
  location: "Petaling Jaya, Malaysia",
  summary:
    "Computer Science graduate with 3 years at Oddle across operations and engineering, including 6 months as a Software Engineer (Aug 2024 – Jan 2025). Ships full-stack AI products end to end: Next.js/React interfaces, FastAPI services, LangGraph agents and pgvector RAG. Projects include NakTahu AI, a live trilingual answer engine with a CI quality gate, and AuditSys AI, a compliance-grade, auditable document assistant. Independent AI engineer since Feb 2026.",
  experience: [
    {
      title: "Independent AI Engineer",
      company: "Self-directed",
      period: "2026 – present",
      bullets: [
        "Built NakTahu AI (live, open source), AuditSys AI (built for Azure Container Apps) and a LightGBM ridership forecaster on real DOSM data; details under Projects.",
      ],
    },
    {
      title: "Software Engineer",
      company: "Oddle, F&B Tech Platform",
      period: "Aug 2024 – Jan 2025",
      note: "Concurrent with the role below",
      bullets: [
        "Built a Node.js/Express Slack bot that automates weather and traffic alerts for delivery operations across Malaysia, Singapore and Hong Kong (Slack Web API, node-cron).",
        "Added Redis TTL caching that cut external API calls by 60%, plus exponential backoff and fallback-to-stale-data; 6+ months with zero downtime on Render.",
        "Set up GitHub Actions CI/CD for linting, testing and deployment on every push.",
      ],
    },
    {
      title: "Logistics & Client Operations Specialist",
      company: "Oddle",
      period: "Mar 2023 – Feb 2026",
      bullets: [
        "Supervised food delivery operations across 4 markets (MY, SG, HK, TW) and resolved merchant disputes through root-cause investigation.",
        "Gathered requirements from ops and merchant teams and turned recurring delivery pain points into the Slack alerting bot above.",
      ],
    },
    {
      title: "Web Developer (Internship)",
      company: "Scacom Technology Sdn Bhd",
      period: "Mar – Jun 2020",
      bullets: ["Bug fixes and webpage localisation in ASP.NET, SQL, HTML, CSS and JavaScript."],
    },
  ],
  projects: [
    {
      name: "NakTahu AI",
      descriptor: "Trilingual answer engine",
      url: "https://naktahu.my",
      urlLabel: "naktahu.my (live, open source)",
      stack: ["LangGraph", "FastAPI", "pgvector", "Next.js 15"],
      bullets: [
        "5-node LangGraph pipeline (router, safety guard, RAG, analyst, synthesiser) behind a FastAPI SSE API; Bahasa Malaysia, English and Mandarin, with ILMU as primary LLM and Claude as fallback. The router uses native tool calling with Pydantic-validated structured output and a JSON-parsing fallback.",
        "Hybrid pgvector retrieval (dense plus BM25), citations only from verified sources; a CI eval gate blocks deploys when temporal accuracy (answer freshness) regresses, with a faithfulness gate at 0.75 when a RAGAS score is supplied, plus a confidence gate and injection scanning.",
      ],
    },
    {
      name: "AuditSys AI",
      descriptor: "Compliance-grade, auditable document-intelligence assistant",
      stack: ["FastAPI", "LangGraph", "pgvector", "Next.js 15", "Azure Container Apps"],
      bullets: [
        "LangGraph agent where every answer cites retrieved passages; unsupported claims are dropped and thin evidence ends in a refusal, not a guess.",
        "SHA-256 hash-chained audit log with a verifier, PII redaction (Presidio), per-user document permissions and a human review queue for low-confidence answers, built for regulated environments.",
        "CI with ruff, pytest and dependency audits; Azure Container Apps infrastructure defined in Bicep.",
      ],
    },
    {
      name: "BeatTraffic KL",
      descriptor: "Transit data, RAG and ridership forecasting",
      stack: ["LightGBM", "scikit-learn", "ONNX", "pgvector", "MCP"],
      bullets: [
        "Transit RAG pipeline and an MCP server with rate limiting and audit logging, built on a 1.86M-row DOSM/Prasarana dataset.",
        "LightGBM on real DOSM Rapid Rail data (91 stations, chronological split): test MAE 706 riders/day vs 1,748 for yesterday's value (about 60% lower), MAPE 16.9%; exported to ONNX.",
      ],
    },
    {
      name: "Switchboard",
      descriptor: "Governed multi-agent orchestration framework",
      stack: ["LangGraph", "Next.js 15"],
      bullets: [
        "Supervisor-delegation agents with a governance layer, human-in-the-loop approval gates and audit logs; eval harness, LangSmith observability and GitHub Actions CI (15/15 tests passing).",
      ],
    },
    {
      name: "Bajet Buddy",
      descriptor: "AI spending-intervention app",
      stack: ["FastAPI", "Next.js 16", "Supabase", "Claude"],
      bullets: [
        "Pre-purchase check pipeline (observe, load context, evaluate risk, generate nudge, finalise) with an explainable rule-based risk engine, Claude-written nudges and receipt OCR.",
      ],
    },
    {
      name: "VidStega",
      descriptor: "Video steganography",
      stack: ["FastAPI", "Celery", "Redis", "OpenCV"],
      bullets: ["AES-256-GCM and Reed-Solomon pipeline, 99.9% data integrity up to 1440p."],
    },
  ],
  skills: [
    {
      group: "AI / LLM",
      items: "LangGraph, LangChain, RAG, hybrid search, Claude SDK, OpenAI-compatible APIs, tool calling, structured outputs (Pydantic), MCP servers, prompt engineering, RAGAS-style evals",
    },
    { group: "Languages", items: "Python, TypeScript, JavaScript, SQL" },
    {
      group: "Backend",
      items: "FastAPI, Node.js, Express, REST APIs, PostgreSQL, Supabase, Redis, Celery, async and scheduled jobs (node-cron)",
    },
    { group: "Frontend", items: "Next.js 15, React, Tailwind CSS, shadcn/ui, Framer Motion" },
    { group: "Data", items: "LightGBM, scikit-learn, ONNX, Pandas, NumPy" },
    {
      group: "Cloud & DevOps",
      items: "Linux CLI, Docker, GitHub Actions CI/CD, Azure Container Apps, Render, Railway, Vercel",
    },
  ],
  education: [
    {
      title: "Bachelor of Computer Science (Hons)",
      school: "Management & Science University",
      period: "Jul 2021 – May 2025",
    },
    {
      title: "Diploma in Information Technology",
      school: "Management & Science University",
      period: "Jul 2018 – Jan 2021",
    },
  ],
  certifications: ["Claude 101", "AI untuk Rakyat (Rakyat Digital)", "Understanding Prompt Engineering"],
  languages: ["English (Professional)", "Mandarin (Native)", "Malay (Professional)", "Cantonese (Working)"],
}
