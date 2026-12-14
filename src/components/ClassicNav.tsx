"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { RiSunLine, RiMoonLine } from "@remixicon/react"
import { Button } from "@/components/base/buttons/button"
import Brand from "@/components/Brand"
import { useScrolled } from "@/lib/use-scrolled"

export default function ClassicNav({
  allowed,
  onEnter,
  anchorBase = "",
}: {
  allowed?: boolean
  onEnter?: () => void
  anchorBase?: string
}) {
  const router = useRouter()
  const scrolled = useScrolled()
  const [dark, setDark] = useState(false),
    [capable, setCapable] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      let preference = matchMedia("(prefers-color-scheme:dark)").matches
      try {
        const saved = localStorage.getItem("theme")
        if (saved) preference = saved === "dark"
      } catch {}
      document.documentElement.classList.toggle("dark", preference)
      document.documentElement.dataset.theme = preference ? "dark" : "light"
      setDark(preference)
      setCapable(
        typeof WebGL2RenderingContext !== "undefined" &&
          !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData,
      )
    })
    return () => cancelAnimationFrame(id)
  }, [])
  function enter() {
    if (onEnter) {
      onEnter()
      return
    }
    try {
      localStorage.setItem("portfolio-view", "mission")
    } catch {}
    router.push("/")
  }
  const mayFly = allowed ?? capable
  return (
    <header className="classic-nav" data-scrolled={scrolled}>
      <Brand />
      <nav aria-label="Classic portfolio">
        <a href={anchorBase + "#projects"}>Projects</a>
        <a href={anchorBase + "#about"}>About</a>
        <Link href="/resume">Resume</Link>
        <a href={anchorBase + "#contact"}>Contact</a>
      </nav>
      <Button
        aria-label="Toggle color theme"
        iconOnly
        leadingIcon={dark ? RiSunLine : RiMoonLine}
        variant="ghost"
        onClick={() => {
          const next = !dark
          setDark(next)
          document.documentElement.classList.toggle("dark", next)
          document.documentElement.dataset.theme = next ? "dark" : "light"
          try {
            localStorage.setItem("theme", next ? "dark" : "light")
          } catch {}
        }}
      />
      {mayFly && (
        <Button variant="secondary" className="rounded-full" onClick={enter}>
          Enter mission
        </Button>
      )}
    </header>
  )
}
