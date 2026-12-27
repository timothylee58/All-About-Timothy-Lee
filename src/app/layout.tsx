import { cx } from "@/utils/cx"
import type { Metadata } from "next"
import localFont from "next/font/local"
import { DirectionProvider } from "@/components/foundations/direction/direction"
import { CONTACT_EMAIL, identity, LINKS_PAGE_URL, SITE_URL, socials } from "@/data/site"
import { certifications, education, honour, languages, skillGroups } from "@/data/profile"
import "./globals.css"
import "@/mamak/mamak.css"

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
const fraunces = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2",
      style: "normal",
      weight: "100 900",
    },
    {
      path: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-italic.woff2",
      style: "italic",
      weight: "100 900",
    },
  ],
  variable: "--font-press",
  display: "swap",
  fallback: ["Georgia", "serif"],
})

const title = "Timothy Lee — Midnight Mamak"
const description =
  "Pull up a chair. Explore Timothy Lee’s projects, work history and hackathon passes over roti canai and teh tarik."
const preview = "/mamak/midnight-mamak.jpg"

export const metadata: Metadata = {
  title: { default: title, template: "%s — Timothy Lee" },
  description,
  metadataBase: new URL(SITE_URL ?? `http://localhost:${process.env.PORT ?? 3000}`),
  ...(SITE_URL ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    title,
    description,
    images: [
      {
        url: preview,
        width: 1200,
        height: 630,
        alt: "Timothy Lee’s illustrated late-night mamak table",
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description, images: [preview] },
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
  award: [honour],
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
      className={cx(GeistSans.variable, GeistMono.variable, fraunces.variable)}
    >
      <body className="mamak">
        <DirectionProvider locale="en-US">{children}</DirectionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  )
}
