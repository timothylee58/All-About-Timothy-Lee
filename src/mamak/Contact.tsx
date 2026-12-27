"use client"

import { useEffect, useRef, useState } from "react"
import {
  RiArrowLeftLine,
  RiArrowRightUpLine,
  RiCheckLine,
  RiDownloadLine,
  RiFacebookCircleLine,
  RiFileCopyLine,
  RiGithubLine,
  RiInstagramLine,
  RiLinkedinBoxLine,
  RiSnapchatLine,
  RiSpotifyLine,
  RiThreadsLine,
  RiWhatsappLine,
} from "@remixicon/react"
import { Button, ButtonLink } from "@/components/base/buttons/button"
import { CONTACT_EMAIL, LINKEDIN_URL, socials } from "@/data/site"
import Postbox from "./Postbox"

const socialIcons: Record<string, typeof RiGithubLine> = {
  GitHub: RiGithubLine,
  LinkedIn: RiLinkedinBoxLine,
  Instagram: RiInstagramLine,
  Threads: RiThreadsLine,
  Facebook: RiFacebookCircleLine,
  Spotify: RiSpotifyLine,
  Snapchat: RiSnapchatLine,
  WhatsApp: RiWhatsappLine,
}

const vcard = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Lee;Timothy;;;",
  "FN:Timothy Lee",
  "EMAIL;TYPE=INTERNET:" + CONTACT_EMAIL,
  "URL:" + LINKEDIN_URL,
  "END:VCARD",
  "",
].join("\r\n")

export default function Contact() {
  const [copied, setCopied] = useState<"idle" | "copied" | "manual">("idle")
  const address = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (copied !== "copied") return
    const timer = window.setTimeout(() => setCopied("idle"), 2600)
    return () => window.clearTimeout(timer)
  }, [copied])
  async function copy() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied("copied")
    } catch {
      if (address.current) {
        const range = document.createRange()
        range.selectNodeContents(address.current)
        window.getSelection()?.removeAllRanges()
        window.getSelection()?.addRange(range)
      }
      setCopied("manual")
    }
  }
  return (
    <section className="mk-contact" aria-label="Contact details">
      <div className="mk-email">
        <a className="mk-mail" href={"mailto:" + CONTACT_EMAIL}>
          <Postbox />
          <h2>Write to me</h2>
          <span className="mk-address" dir="ltr" ref={address}>
            {CONTACT_EMAIL}
          </span>
        </a>
        <div className="mk-contact-actions">
          <Button
            variant="ghost"
            className="mk-solid"
            leadingIcon={copied === "copied" ? RiCheckLine : RiFileCopyLine}
            onClick={copy}
          >
            {copied === "copied" ? "Email copied" : "Copy email"}
          </Button>
          <ButtonLink
            variant="ghost"
            download="Timothy-Lee.vcf"
            href={"data:text/vcard;charset=utf-8," + encodeURIComponent(vcard)}
            leadingIcon={RiDownloadLine}
          >
            Save contact
          </ButtonLink>
        </div>
        <p role="status" className={copied === "manual" ? "text-body-regular" : "sr-only"}>
          {copied === "manual"
            ? "The email address is selected. Use your device’s Copy command."
            : copied === "copied"
              ? "Email copied to clipboard."
              : ""}
        </p>
      </div>
      <div className="mk-feed">
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <defs>
            <filter id="mk-ink-edge" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency=".14" numOctaves="3" seed="7" />
              <feDisplacementMap
                in="SourceGraphic"
                scale="3"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
        <div className="mk-slot" aria-hidden="true" />
        <article className="mk-slip" aria-label="Contact slip">
          <div className="mk-slip-head">
            <span>Midnight Mamak</span>
            <span>Contact slip</span>
          </div>
          <h2>Socials</h2>
          <ul>
            {socials.map((s) => (
              <li key={s.platform}>
                <ButtonLink
                  variant="ghost"
                  className="mk-social"
                  leadingIcon={socialIcons[s.platform]}
                  trailingIcon={RiArrowRightUpLine}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{s.platform}</span>
                  <bdi dir="auto">{s.handle}</bdi>
                </ButtonLink>
              </li>
            ))}
          </ul>
          <p lang="ms" className="mk-thanks">
            Terima kasih!
          </p>
        </article>
      </div>
      <ButtonLink
        href="/"
        variant="ghost"
        className="mk-return mk-inline"
        leadingIcon={RiArrowLeftLine}
      >
        Back to the mamak
      </ButtonLink>
    </section>
  )
}
