export const experience = [
  {
    title: "Web Developer (Internship)",
    company: "Scacom Technology Sdn Bhd",
    location: "Puchong, Selangor",
    start: "Mar 2020",
    end: "Jun 2020",
    source: "both",
    concurrent: false,
    bullets: ["Bug fixes and webpage localisation in ASP.NET, SQL, HTML, CSS and JavaScript."],
  },
  {
    title: "Social Media Manager",
    company: "Easy Rooms Management Sdn Bhd",
    location: "Shah Alam, Selangor",
    start: "May 2020",
    end: "Aug 2020",
    source: "linkedin",
    concurrent: false,
    bullets: [
      "Managed social media accounts and contributed creative design and photography for property events.",
    ],
  },
  {
    title: "Onboarding & Tech Support Specialist",
    company: "EasyEat",
    location: "Kuala Lumpur",
    start: "Oct 2020",
    end: "Jan 2022",
    source: "linkedin",
    concurrent: false,
    bullets: [
      "Organised restaurant merchant POS onboarding and support. Set up systems and hardware at client sites and integrated them with the product.",
    ],
  },
  {
    title: "Delivery & Logistics Operations Executive",
    company: "EasyEat",
    location: "Kuala Lumpur",
    start: "Apr 2021",
    end: "Jan 2022",
    source: "linkedin",
    concurrent: true,
    bullets: [
      "Coordinated food delivery between consumers and stakeholders and designed more efficient delivery processes.",
    ],
  },
  {
    title: "Marketing Executive",
    company: "EasyEat",
    location: "Kuala Lumpur",
    start: "May 2021",
    end: "Apr 2022",
    source: "linkedin",
    concurrent: true,
    bullets: [
      "Worked with local and overseas creative teams on digital content for food businesses. Planned campaigns to grow restaurant sales and managed social media marketing channels in Malaysia.",
    ],
  },
  {
    title: "Logistics & Client Operations Specialist",
    company: "Oddle",
    location: "Kuala Lumpur",
    start: "Mar 2023",
    end: "Feb 2026",
    source: "resume",
    concurrent: false,
    bullets: [
      "Supervised food delivery operations across Malaysia, Singapore, Hong Kong and Taiwan. Resolved merchant disputes through root-cause investigation.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Oddle",
    location: "Kuala Lumpur",
    start: "Aug 2024",
    end: "Jan 2025",
    source: "both",
    concurrent: true,
    bullets: [
      "Built a Node.js/Express Slack bot for automated weather and traffic alerts in Malaysia, Singapore and Hong Kong.",
      "Redis TTL caching cut external API calls by 60%. Exponential backoff and fallback to stale data supported 6+ months with zero downtime on Render.",
      "Set up GitHub Actions CI/CD for linting, testing and deployment. Built Slack Block Kit severity indicators, used Axios and Puppeteer, and helped migrate merchants and logistics teams between communication platforms.",
    ],
  },
  {
    title: "SeKodLah TechHive Programme (Bootcamp)",
    company: "Forest Interactive Foundation",
    location: "Kuala Lumpur, MY",
    start: "Apr 2026",
    end: "May 2026",
    source: "resume",
    concurrent: true,
    bullets: [
      "Completed a 26-day technology bootcamp covering data analytics, UI/UX, cybersecurity, cloud, artificial intelligence and career readiness.",
      "Presented learning on SQL, Python data preprocessing, data visualisation, Looker Studio and dashboard design.",
      "Gained exposure to UI/UX foundations and Figma prototyping, Cloudflare security, WAF rules, virtual machines, disaster recovery and IAM.",
      "Practised LLMs, RAG, agentic AI and AI governance through capstone work and a 40-hour hackathon.",
    ],
  },
  {
    title: "Independent AI Engineer",
    company: "Self-directed",
    location: "Petaling Jaya, Malaysia",
    start: "2026",
    end: "present",
    source: "resume",
    concurrent: false,
    bullets: ["Built NakTahu AI, AuditSys AI and a LightGBM ridership forecaster on real DOSM data."],
  },
]

export const education = [
  {
    title: "Bachelor of Computer Science (Hons)",
    school: "Management & Science University",
    dates: "Jul 2021 – May 2025",
    show: true,
    source: "both",
  },
  {
    title: "Diploma in Information Technology",
    school: "Management & Science University",
    dates: "Jul 2018 – Jan 2021",
    show: true,
    source: "both",
  },
  {
    title: "SPM (Sijil Pelajaran Malaysia)",
    school: "SMJK Sin Min",
    dates: "2013 – 2017",
    show: true,
    source: "linkedin",
  },
  {
    title: "UPSR",
    school: "SJK(C) Sin Min B",
    dates: "2007 – 2012",
    show: false,
    source: "linkedin",
  },
]

export const honour = "The Star Education Fund/MSU Presidential Scholarship"

export const certificates = {
  chubbChampion: {
    title: "Champion",
    result: "1st place, Team 2",
    event: "Chubb AI-Powered Hackathon 2026",
    issuer: "Chubb Engineering Center Malaysia and Training.Com Asia",
    date: "15 December 2026",
    location: "Kuala Lumpur",
    href: "/certificates/chubb-ai-hackathon-2026-champion.pdf",
    image: "/certificates/chubb-ai-hackathon-2026-champion.webp",
    width: 1075,
    height: 1521,
    alt: "Certificate of Achievement: Team 2 named Champion at the Chubb AI-Powered Hackathon 2026",
  },
  chubbParticipation: {
    title: "Certificate of participation",
    result: "Participant",
    event: "Chubb AI-Powered Hackathon 2026",
    issuer: "Chubb Engineering Center Malaysia and Training.Com Asia",
    date: "15 December 2026",
    location: "Kuala Lumpur",
    href: "/certificates/chubb-ai-hackathon-2026-participation.pdf",
    image: "/certificates/chubb-ai-hackathon-2026-participation.webp",
    width: 1521,
    height: 1075,
    alt: "Certificate of Participation for the Chubb AI-Powered Hackathon 2026",
  },
  tencentCloud: {
    title: "Certificate of achievement",
    result: "Verdant: Expert Knowledge Transfer for Building Operations",
    event: "2026 Tencent Cloud Hackathon, AI Agent Track (Singapore)",
    issuer: "Tencent Cloud",
    date: "4 December 2026",
    location: "Singapore",
    href: "/certificates/tencent-cloud-hackathon-2026-singapore.webp",
    image: "/certificates/tencent-cloud-hackathon-2026-singapore.webp",
    width: 1180,
    height: 1666,
    alt: "Tencent Cloud Hackathon AI Agent Track (Singapore) certificate of achievement, certificate number SPC-TCHAA-26110739",
  },
}

export const achievements = Object.values(certificates)

export const certifications = [
  "Claude 101",
  "AI untuk Rakyat (Rakyat Digital)",
  "Understanding Prompt Engineering",
  "Cloud untuk Rakyat",
  "AI Safety",
  "AI and Innovation: How MongoDB Enables a Resilient AI Strategy",
  "HTML Course Certification",
]

export const languages = [
  "English (Professional)",
  "Mandarin (Native)",
  "Malay (Professional)",
  "Cantonese (Working)",
]

export const waysOfWorking = "Agile & Waterfall"

export const skillGroups = [
  {
    group: "AI / LLM",
    items: [
      "LangGraph",
      "LangChain",
      "RAG",
      "hybrid search",
      "Claude SDK",
      "OpenAI-compatible APIs",
      "prompt engineering",
      "RAGAS-style evals",
    ],
    source: "resume",
  },
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL"],
    source: "resume",
  },
  {
    group: "Backend",
    items: ["FastAPI", "Node.js", "Express", "PostgreSQL", "Supabase", "Redis", "Celery"],
    source: "resume",
  },
  {
    group: "Frontend",
    items: ["Next.js 15", "React", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
    source: "resume",
  },
  {
    group: "Data",
    items: ["LightGBM", "scikit-learn", "ONNX", "Pandas", "NumPy"],
    source: "resume",
  },
  {
    group: "Cloud & DevOps",
    items: ["Docker", "GitHub Actions CI/CD", "Azure Container Apps", "Render", "Railway", "Vercel"],
    source: "resume",
  },
]

export const threats = [
  {
    threat: "Prompt injection",
    defence: "Injection scanning",
    project: "NakTahu AI",
  },
  {
    threat: "Unsafe request",
    defence: "Safety-guard node in the pipeline",
    project: "NakTahu AI",
  },
  {
    threat: "Unverified citation",
    defence: "Citations only from verified sources",
    project: "NakTahu AI",
  },
  {
    threat: "Quality regression",
    defence: "CI eval gate (faithfulness, temporal accuracy) blocks deploys",
    project: "NakTahu AI",
  },
  {
    threat: "Unsupported claim",
    defence: "Claim dropped; thin evidence → refusal",
    project: "AuditSys AI",
  },
  {
    threat: "PII exposure",
    defence: "Presidio PII redaction",
    project: "AuditSys AI",
  },
  {
    threat: "Log tampering",
    defence: "SHA-256 hash-chained audit log + verifier",
    project: "AuditSys AI",
  },
  {
    threat: "Unauthorised access",
    defence: "Per-user document permissions",
    project: "AuditSys AI",
  },
  {
    threat: "Vulnerable dependency",
    defence: "Dependency audits in CI",
    project: "AuditSys AI",
  },
  {
    threat: "Upstream API failure",
    defence: "Exponential backoff + fallback-to-stale-data",
    project: "Oddle Slack bot",
  },
  {
    threat: "Interception",
    defence: "AES-256-GCM encryption",
    project: "VidStega",
  },
  {
    threat: "Data corruption",
    defence: "Reed-Solomon coding (99.9% integrity up to 1440p)",
    project: "VidStega",
  },
]
