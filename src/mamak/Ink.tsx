"use client"

import { useEffect, useRef } from "react"

type Mark = { x: number; y: number; vx: number; vy: number; radius: number; age: number; life: number }

// A small pool of short-lived ink flecks. Idle pages do no canvas work.
export default function Ink({ raining }: { raining: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const page = canvas?.parentElement
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx || !page) return
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const flecks: Mark[] = []
    let width = 0,
      height = 0,
      frame = 0,
      lastTime = 0,
      prevX = 0,
      prevY = 0
    const styles = getComputedStyle(page)
    const paper = styles.getPropertyValue("--color-press-paper")
    const ink = styles.getPropertyValue("--color-press-ink")
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    })
    resize.observe(canvas)
    function tick(time: number) {
      if (!ctx) return
      frame = 0
      const dt = Math.min(32, time - lastTime)
      lastTime = time
      ctx.clearRect(0, 0, width, height)
      if (media.matches || document.hidden) return
      if (raining) {
        ctx.strokeStyle = paper
        ctx.globalAlpha = 0.31
        ctx.lineWidth = 1.1
        ctx.beginPath()
        for (let i = 0; i < Math.min(160, width / 6); i++) {
          const speed = 0.42 + (i % 7) * 0.053
          const y = ((time * speed + i * 71) % (height + 24)) - 24
          const x = (i * 911.77 + width - 0.21 * y) % (width + 30)
          ctx.moveTo(x, y)
          ctx.lineTo(x - 4 * speed, y + 21 * speed)
        }
        ctx.stroke()
      }
      for (let i = flecks.length - 1; i >= 0; i--) {
        const p = flecks[i]
        p.age += dt
        if (p.age >= p.life) {
          flecks.splice(i, 1)
          continue
        }
        p.x += p.vx * dt
        p.y += p.vy * dt
        const alpha = 1 - p.age / p.life
        ctx.fillStyle = i % 3 ? paper : ink
        ctx.globalAlpha = alpha * 0.84
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius * (0.44 + alpha), 0, 2 * Math.PI)
        ctx.fill()
      }
      if (raining || flecks.length) requestTick()
    }
    function requestTick() {
      if (!frame && !media.matches && !document.hidden) frame = requestAnimationFrame(tick)
    }
    function scatter(e: PointerEvent) {
      if (!canvas || media.matches || (e.pointerType === "touch" && e.type === "pointermove")) return
      const burst = e.type === "pointerdown"
      if (!burst && Math.hypot(e.clientX - prevX, e.clientY - prevY) < 4) return
      prevX = e.clientX
      prevY = e.clientY
      const bounds = canvas.getBoundingClientRect()
      for (let i = 0; i < (burst ? 48 : 8); i++) {
        const theta = Math.random() * Math.PI * 2
        const r = 5 + Math.random() * 13
        const speed = Math.random() * (burst ? 0.19 : 0.046)
        flecks.push({
          x: prevX - bounds.left + r * Math.cos(theta),
          y: prevY - bounds.top + r * Math.sin(theta),
          vx: Math.cos(theta) * speed,
          vy: Math.sin(theta) * speed - 0.02,
          radius: 0.35 + Math.random() * (burst ? 1.35 : 0.88),
          age: 0,
          life: (burst ? 440 : 160) + Math.random() * 200,
        })
      }
      if (flecks.length > 240) flecks.splice(0, flecks.length - 240)
      requestTick()
    }
    function reset() {
      flecks.length = 0
      ctx?.clearRect(0, 0, width, height)
      if (raining) requestTick()
    }
    if (raining) requestTick()
    page.addEventListener("pointermove", scatter, { passive: true })
    page.addEventListener("pointerdown", scatter, { passive: true })
    media.addEventListener("change", reset)
    document.addEventListener("visibilitychange", reset)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      page.removeEventListener("pointermove", scatter)
      page.removeEventListener("pointerdown", scatter)
      media.removeEventListener("change", reset)
      document.removeEventListener("visibilitychange", reset)
      ctx.clearRect(0, 0, width, height)
    }
  }, [raining])
  return <canvas ref={ref} className="mk-ink" aria-hidden="true" />
}
