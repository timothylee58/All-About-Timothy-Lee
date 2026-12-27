"use client"

import { useRef, useState } from "react"
import { RiFileCopyLine, RiCheckLine, RiDownloadLine } from "@remixicon/react"
import { Button, ButtonLink } from "@/components/base/buttons/button"
import { CONTACT_EMAIL, LINKEDIN_URL, socials } from "@/data/site"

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
  const address = useRef<HTMLAnchorElement>(null)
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
    <section className="mk-contact">
      <div className="mk-email">
        <h2>Write to me</h2>
        <a className="mk-address" dir="ltr" ref={address} href={"mailto:" + CONTACT_EMAIL}>
          {CONTACT_EMAIL}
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
        <div className="mk-slot" aria-hidden="true" />
        <article className="mk-slip" aria-label="Contact slip">
          <div className="mk-slip-head">
            <span>Midnight Mamak</span>
            <span>Contact slip</span>
          </div>
          <h2>Timothy Lee</h2>
          <ul>
            {socials.map((s) => (
              <li key={s.platform}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  <span>{s.platform}</span>
                  <i aria-hidden="true" />
                  <span>{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
          <p lang="ms" className="mk-thanks">
            Terima kasih!
          </p>
        </article>
      </div>
    </section>
  )
}
