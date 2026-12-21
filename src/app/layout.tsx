import { cx } from "@/utils/cx"
import type { Metadata } from "next"
import localFont from "next/font/local"
import { DirectionProvider } from "@/components/foundations/direction/direction"
import { CONTACT_EMAIL, identity, LINKS_PAGE_URL, SITE_URL, socials } from "@/data/site"
import { achievements, certifications, education, honour, languages, skillGroups } from "@/data/profile"
import "./globals.css"

const GeistSans = localFont({
  src: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  preload: false,
  variable: "--font-geist-sans",
})
const GeistMono = localFont({
  src: "../../node_modules/@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff2",
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-geist-mono",
})
const instrumentSerif = localFont({
  src: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-mission-serif",
  fallback: ["Georgia", "serif"],
})
const title = identity.name + " — " + identity.headline
const description =
  "AI engineer in Petaling Jaya, Malaysia building LLM and RAG systems end to end with Python, LangGraph, FastAPI, pgvector and Next.js. Creator of NakTahu AI."
export const metadata: Metadata = {
  title,
  description,
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL), alternates: { canonical: "/" } } : {}),
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/mission/key-visual.jpg", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/mission/key-visual.jpg"] },
}
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: identity.name,
  alternateName: "Timothy Lee",
  jobTitle: "AI Engineer",
  description: identity.headline,
  email: "mailto:" + CONTACT_EMAIL,
  address: {
    "@type": "PostalAddress",
    addressLocality: identity.location.split(",")[0],
    addressCountry: "MY",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: education[0].school },
    { "@type": "HighSchool", name: education[2].school },
  ],
  award: [honour, ...achievements.map((a) => a.title + ", " + a.event)],
  knowsLanguage: languages.map((l) => l.split(" (")[0]),
  knowsAbout: skillGroups.flatMap((g) => g.items),
  hasCredential: certifications.map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
  sameAs: [...socials.map((s) => s.url), LINKS_PAGE_URL],
  ...(SITE_URL ? { url: SITE_URL } : {}),
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-US"
      dir="ltr"
      className={cx(GeistSans.variable, GeistMono.variable, instrumentSerif.variable)}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/mission/orbit-portrait.avif"
          media="(max-width: 759px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/mission/orbit.webp"
          media="(min-width: 760px)"
          fetchPriority="high"
        />
      </head>
      <body>
        <DirectionProvider locale="en-US">{children}</DirectionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  )
}
