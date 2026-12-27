import Image from "next/image"
import Link from "next/link"
import { print } from "./menu"

export function Wordmark() {
  return (
    <Link href="/" className="mk-wordmark" aria-label="Timothy Lee — Midnight Mamak home">
      <Image src="/mamak/timothy.png" width={40} height={40} alt="" unoptimized />
      Timothy Lee
    </Link>
  )
}

// Preserve the hand-lettered title, including the ink breaks and uneven baseline.
export function Signature() {
  return (
    <h1 className="mk-signature">
      <span className="sr-only">
        <span lang="ms">Selamat datang</span>, I’m Timothy Lee
      </span>
      <svg viewBox="74 139 564 172" aria-hidden="true">
        <defs>
          <clipPath id="mk-letters">
            <path d="M87 139H384V185H525L525 211L638 216V294H452V311H395V296H74V185H87Z" />
          </clipPath>
        </defs>
        <image href={print} width="1672" height="941" clipPath="url(#mk-letters)" />
      </svg>
    </h1>
  )
}

export function Brush() {
  return (
    <svg aria-hidden="true" className="mk-brush" viewBox="0 0 400 84" preserveAspectRatio="none">
      <path
        fill="currentColor"
        d="M8 42C10 10 45 8 81 7Q208 3 315 7C369 8 395 13 394 42C393 72 360 78 320 77Q169 76 78 78C30 78 5 73 8 42Z"
      />
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path
          strokeWidth="2.7"
          strokeDasharray="11 4 23 3 12 1 16 2 3 2"
          d="M5 45C4 10 47 4 78 5Q215 1 325 5C371 6 396 13 396 39C400 71 361 80 318 79Q180 77 78 80C36 81 1 73 5 45Z"
        />
        <path
          strokeWidth="1.2"
          strokeDasharray="26 5 4 23 2 1 38 2 12 14"
          d="M3 47C2 12 44 2 78 3Q219 0 327 3C369 5 399 11 398 37C402 72 360 82 317 81Q180 79 77 82C36 83 2 75 3 47Z"
        />
      </g>
    </svg>
  )
}

export function NumberMark({ numeral }: { numeral: string }) {
  return (
    <span className="mk-number" aria-hidden="true">
      <svg viewBox="0 0 43 43">
        <path
          d="M22 2C45 3 48 39 22 41C-5 42 -3 2 22 2Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
        />
        <path
          d="M8 8C3 12 1 24 7 32M27 39C42 34 45 13 29 5"
          fill="none"
          stroke="currentColor"
          strokeWidth=".85"
        />
      </svg>
      {numeral}
    </span>
  )
}
