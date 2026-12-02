import { education, honour } from "@/data/profile"

export const landing = [
  ["AI Engineer.", "Full-Stack Developer.", "LLM & RAG Systems."],
  ["Computer Science", "graduate.", "3 years at Oddle."],
  ["LLM and RAG systems,", "end to end."],
  ["I build with AI,", "and for AI."],
]
export const subtitles = [
  "Timothy Lee Yung Yau · Petaling Jaya, Malaysia",
  "From restaurant merchant onboarding to software engineering.",
  "Python, LangGraph, FastAPI, pgvector and Next.js.",
  "Independent AI engineer since Feb 2026.",
]

export const worlds = [
  {
    name: "Horizon",
    section: "Projects",
    id: "horizon",
    question: "What have I shipped?",
    intro: "Connect the stars to launch each build.",
    game: "Constellation draw",
    complete: "Projects discovered.",
    recap: ["Builds that ship", "More builds", "GitHub beacon"],
    briefing: [
      [
        "Live and open source",
        "NakTahu AI runs at naktahu.my in Bahasa Malaysia, English and Mandarin.",
      ],
      [
        "Answers that cite",
        "Every AuditSys AI answer cites retrieved passages. Thin evidence ends in a refusal.",
      ],
      [
        "Measured, not guessed",
        "BeatTraffic KL beats yesterday’s baseline by about 60% (MAE 706 vs 1,748).",
      ],
    ],
  },
  {
    name: "Dusk",
    section: "Experience",
    id: "dusk",
    question: "Where does the ops instinct come from?",
    intro: "Plot a course through eight roles.",
    game: "Compass stop",
    complete: "Course plotted.",
    recap: ["From ops floor to AI systems", "The Oddle Slackbot", "LinkedIn beacon"],
    briefing: [
      ...[education[1], education[0]].map((item) => [item.title, item.school + " · " + item.dates]),
      ["Honours", honour],
      ["Operations", "3 years at Oddle, across 4 markets (MY, SG, HK, TW)."],
    ],
  },
  {
    name: "Space",
    section: "Skills & AI safety",
    id: "space",
    question: "Can this stack hold under pressure?",
    intro: "Move the shield to defend the core.",
    game: "Shield defend",
    complete: "Systems protected.",
    recap: ["The stack", "Certifications", "Languages"],
    briefing: [
      ["Defend the core", "Rotate the shield to intercept incoming shards."],
      ["Learn the defence", "Each block reveals a safeguard from a real project."],
      ["Unlock the stack", "Every two blocks reveal a skill group. Block all twelve to win."],
    ],
  },
]

export const placeholders = [
  "Production domain and portfolio live URL",
  "AuditSys AI live demo",
  "Certification issuers and dates",
]
