export const GITHUB_LOGIN = "timothylee58"
export const CONTACT_EMAIL = "timothylee_lyy@hotmail.com"
export const LINKS_PAGE_URL = "https://jomqr.my/yungyaulee"
// Worker runtime variables aren't available when Next builds the client and sitemap.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === "production" ? "https://timothyleeyungyau.site" : null)
export const socials = [
  {
    platform: "GitHub",
    handle: "@timothylee58",
    url: "https://github.com/timothylee58",
    label: "code",
  },
  {
    platform: "LinkedIn",
    handle: "Timothy Lee Yung Yau",
    url: "https://www.linkedin.com/in/timothy-leeyy/",
    label: "career",
  },
  {
    platform: "Instagram",
    handle: "@timothylee_lyy",
    url: "https://www.instagram.com/timothylee_lyy",
    label: "photos",
  },
  {
    platform: "Threads",
    handle: "@timothylee_lyy",
    url: "https://www.threads.com/@timothylee_lyy",
    label: "posts",
  },
  {
    platform: "Facebook",
    handle: "timothylee.lyy",
    url: "https://www.facebook.com/timothylee.lyy/",
    label: "personal",
  },
  {
    platform: "Spotify",
    handle: "Spotify profile",
    url: "https://open.spotify.com/user/22l5mv3e64bfqzxjjsft7ftwq",
    label: "music",
  },
  {
    platform: "Snapchat",
    handle: "timothylyy58",
    url: "https://www.snapchat.com/add/timothylyy58",
    label: "chat",
  },
  {
    platform: "WhatsApp",
    handle: "Message on WhatsApp",
    url: "https://wa.me/60143045270",
    label: "direct message",
  },
]

export const identity = {
  name: "Timothy Lee Yung Yau",
  headline: "AI Engineer | Full-Stack Developer | LLM & RAG Systems",
  location: "Petaling Jaya, Malaysia",
  summary:
    "Computer Science graduate with 3 years at Oddle, including 6 months as a Software Engineer (Aug 2024 – Jan 2025). Builds LLM and RAG systems end to end with Python, LangGraph, FastAPI, pgvector and Next.js, including NakTahu AI, a live trilingual answer engine with a CI quality gate. Independent AI engineer since Feb 2026.",
  status:
    "Actively looking for AI engineer, automation and software engineering roles, internships or permanent.",
}

export const LINKEDIN_URL = socials[1].url
export const LIVE_PROJECT_URL = "https://naktahu.my"
