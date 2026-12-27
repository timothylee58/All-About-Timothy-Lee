import { memo, useId } from "react"
import { print } from "./menu"

// Keep the ink edges in the original coordinate system. A shared press sheet
// supplies the scenery, paper textures and each independently moving cutout.
const outlines = {
  skyline:
    "M514 0H536V166L610 181L622 183L637 197L656 205V171L719 145V0H1672V941H335L353 801L392 789L411 778L416 730L454 682L506 649L515 615V479L512 436L471 406L411 389L411 375L498 372L517 316L629 310L646 271L636 215L551 202L514 183Z",
  train:
    "M1015 201Q1017 181 1026 169Q1029 165 1041 163L1283 127Q1308 122 1314 139L1326 167L1324 171L1015 206Z",
  line: "M964 124L1180 81L1352 112L1415 151L1415 161L988 210L970 174Z",
  mug: "M578 535Q586 503 680 509Q744 517 742 538L722 733Q719 753 654 758Q599 752 596 736L593 716C499 716 500 550 581 568Z",
  laptop: "M765 662L936 595L980 410Q982 396 1006 396L1262 374L1229 628L1128 722L1115 729L778 685Z",
  leftPass: "M1161 804L1176 719L1206 714L1207 696L1226 694L1227 712L1255 710L1265 793L1261 805Z",
  rightPass: "M1258 741L1281 736L1275 709L1291 706L1298 730L1319 727L1389 808L1306 834L1259 767Z",
  cat: "M1553 432Q1551 416 1559 406L1558 376Q1561 370 1584 392Q1599 388 1618 395Q1648 381 1649 389L1641 416L1642 445L1555 444Z",
  chair: "M1527 355L1663 356L1662 443Q1603 427 1533 437Z",
  printer:
    "M1360 697L1367 614Q1374 571 1416 558L1460 560Q1477 544 1505 547L1572 553L1600 568Q1626 568 1628 607L1632 690L1571 730L1518 736L1484 812L1373 778L1404 716Z",
  slip: "M1440 611L1545 624L1521 722Q1505 782 1484 811Q1434 786 1373 778Q1393 764 1406 715Z",
  fan: "M1260 367C1257 283 1311 226 1374 230C1481 225 1510 438 1410 479L1425 525Q1451 528 1457 554L1410 560Q1376 573 1370 591L1306 585L1310 551Q1312 532 1361 525L1367 483Q1270 480 1260 367Z",
  roti: "M619 941Q607 766 789 718Q1007 667 1138 784Q1202 843 1137 941Z",
} as const

type Cut = keyof typeof outlines

function Stock() {
  return <image href={print} width="1672" height="941" />
}

export function Grain() {
  return (
    <svg className="mk-grain" aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern
          id="mk-night"
          width="295"
          height="126"
          patternUnits="userSpaceOnUse"
          viewBox="225 4 295 126"
        >
          <Stock />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#mk-night)" />
    </svg>
  )
}

// Standalone vignettes use the same blocks as the moving homepage.
const crops = {
  merdeka: "584 0 120 210",
  mug: "509 500 246 267",
  laptop: "760 371 510 365",
  train: "1009 119 324 94",
  printer: "1354 540 285 279",
  fan: "1254 220 222 380",
  leftPass: "1153 688 120 128",
  rightPass: "1250 699 149 142",
}

export function Vignette({ kind }: { kind: keyof typeof crops }) {
  const id = useId()
  if (kind === "merdeka") {
    return (
      <svg aria-hidden="true" className="mk-cut" viewBox={crops.merdeka}>
        <Merdeka />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" className="mk-cut" viewBox={crops[kind]}>
      <defs>
        <clipPath id={id}>
          <path d={outlines[kind]} />
        </clipPath>
      </defs>
      <g clipPath={"url(#" + id + ")"}>
        <Stock />
      </g>
    </svg>
  )
}

// Asymmetric spire and folded glass faces, hatched in the same two inks as the shoplots.
function Merdeka() {
  const id = useId()
  const silhouette = "M616 203L621 110L625 83L639 58L651 45L656 78L664 111L669 203Z"
  return (
    <g stroke="var(--color-press-paper)" strokeLinejoin="round" fill="none">
      <defs>
        <clipPath id={id}><path d={silhouette} /></clipPath>
      </defs>
      <path d="M647 56L651 9L653 58Z" fill="var(--color-press-paper)" />
      <path d={silhouette} fill="var(--color-press-ink)" strokeWidth="1.6" />
      <g clipPath={"url(#" + id + ")"}>
        <path fill="var(--color-press-paper)" opacity=".68" d="M615 204L624 77L652 43L633 117Z M633 117L664 111L647 163Z" />
        <path fill="var(--color-press-paper)" opacity=".33" d="M633 117L651 45L665 111Z M647 163L669 203H628Z" />
        {Array.from({ length: 57 }, (_, i) => (
          <path key={i} transform={"translate(0 " + (45 + i * 2.85) + ")"}
            d="M615 4L635 0L672 4" stroke={i % 4 === 0 ? "var(--color-press-paper)" : "var(--color-press-ink)"} strokeWidth=".95" />
        ))}
        <path d="M615 202L633 117L651 45L664 111L633 117L625 82L655 78L633 117L647 163L665 111M626 205L647 163L670 203M620 111L647 163" />
        <path strokeDasharray="2 2 6 3" strokeWidth="1.4" d="M624 90L620 201M658 99L662 202M650 111L651 200M637 105L632 202" />
      </g>
    </g>
  )
}

function Cutout({ shape, className }: { shape: Cut; className?: string }) {
  return (
    <g className={className}>
      <use href="#mk-sheet" clipPath={"url(#cut-" + shape + ")"} />
    </g>
  )
}

function Railway() {
  return (
    <g clipPath="url(#cut-line)">
      <path d={outlines.train} stroke="url(#mk-night)" strokeWidth="3" fill="url(#mk-night)" />
      <g stroke="currentColor" opacity=".74" strokeWidth="1.6">
        <path d="M1000 204L1344 162M1000 211L1344 171" />
        {Array.from({ length: 19 }, (_, i) => (
          <path
            key={i}
            d="M0 0v12"
            transform={"translate(" + (1014 + i * 17.6) + " " + (201.5 - i * 2.15) + ")"}
          />
        ))}
      </g>
      <g className="mk-train">
        <Cutout shape="train" />
        <g className="mk-headlamp" fill="currentColor">
          <path d="M1321 157l55 -23 9 22 -63 5Z" opacity=".28" />
          <circle cx="1321" cy="158" r="3" />
          <path d="M1094 168l14 -2 -1 8 -14 2ZM1203 151l11 -2v9l-11 2Z" />
        </g>
      </g>
    </g>
  )
}

export function FanBlades() {
  return (
    <g transform="translate(1321 357) rotate(3) scale(.74 1)">
      <g className="mk-blades" fill="currentColor">
        {[0, 120, 240].map((angle) => (
          <g key={angle} transform={"rotate(" + angle + ")"}>
            <path
              d="M-9 -18C-48 -56 -26 -107 10 -108Q70 -102 53 -70C43 -45 20 -33 13 -11Z"
              opacity=".52"
            />
            <path
              d="M-15 -26Q-48 -82 6 -103M-11 -25Q-41 -78 10 -100M-7 -24Q-32 -76 17 -99"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </g>
        ))}
      </g>
      {Array.from({ length: 36 }, (_, i) => (
        <path
          key={i}
          d="M0 -22Q-3 -69 0 -108"
          transform={"rotate(" + 10 * i + ")"}
          fill="none"
          stroke="var(--color-press-ink)"
          strokeWidth="1.8"
          opacity=".76"
        />
      ))}
    </g>
  )
}

export function Cat() {
  return (
    <>
      <g clipPath="url(#cut-chair)">
        <path d={outlines.cat} fill="url(#mk-night)" stroke="url(#mk-night)" strokeWidth="4" />
        <g className="mk-cat">
          <path d="M1569 436q24 45 59 2v-18l-57 -8Z" fill="currentColor" />
          <Cutout shape="cat" />
          <path
            className="mk-blink"
            d="M1562 416q11 -7 21 2M1602 422q11 -8 22 1"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
          />
          <path
            className="mk-blink"
            d="M1561 415q9 8 22 2M1602 421q11 8 21 1"
            fill="none"
            stroke="var(--color-press-ink)"
            strokeWidth="2"
          />
        </g>
      </g>
      <path
        className="mk-purr"
        d="M1543 393l-13 -6m20 -6l-5 -12m97 6l6 -11m6 21l11 -7"
        strokeWidth="3.5"
        strokeLinecap="round"
        stroke="currentColor"
      />
    </>
  )
}

function Laptop() {
  return (
    <g>
      <path className="mk-screen" d="M997 420L1255 397L1216 599L956 578Z" fill="currentColor" />
      <path className="mk-caret" d="M1080 558h6l-2 8h-6Z" fill="currentColor" />
      <path
        className="mk-typing"
        d="M1080 559h51m-98 9h63m7 0h24m6 0h33"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeDasharray="170"
      />
      <path className="mk-scan" d="M997 422L1252 398" stroke="currentColor" strokeWidth="4" />
    </g>
  )
}

function Lanyards() {
  return (
    <>
      <g className="mk-card-shadows" fill="url(#mk-stock)">
        <path d={outlines.leftPass} />
        <path d={outlines.rightPass} />
      </g>
      <Cutout shape="rightPass" className="mk-right-pass" />
      <Cutout shape="leftPass" className="mk-left-pass" />
    </>
  )
}

function Printer() {
  return (
    <g>
      <g className="mk-print">
        <Cutout shape="slip" />
      </g>
      <Cutout shape="slip" />
      <path
        className="mk-led"
        d="M1405 600l18 3"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  )
}

function TehTarik() {
  return (
    <g className="mk-steam" fill="none" stroke="currentColor" strokeLinecap="round">
      <path
        d="M654 514C623 504 670 471 625 454C584 437 540 494 523 448C509 417 554 391 478 378"
        strokeWidth="3"
      />
      <path
        d="M628 518C602 493 654 482 604 471C576 461 549 497 521 464C484 420 533 414 470 389"
        strokeWidth="1.8"
      />
      <path
        d="M675 519C638 488 675 447 626 439C588 431 543 468 539 431C536 406 551 390 497 368"
        strokeWidth="2"
      />
    </g>
  )
}

const stars = [
  [794, 76, 3.5],
  [994, 124, 2],
  [878, 70, 2],
  [1060, 80, 3],
  [1111, 114, 1.6],
  [743, 119, 1.8],
  [920, 40, 1.5],
  [763, 54, 1.7],
  [825, 37, 1.5],
  [1150, 94, 1.5],
]

export const Illustration = memo(function Illustration() {
  return (
    <svg className="mk-printing" aria-hidden="true" viewBox="0 0 1672 941" preserveAspectRatio="none">
      <defs>
        <image id="mk-sheet" href={print} width="1672" height="941" />
        {Object.entries(outlines).map(([key, d]) => (
          <clipPath id={"cut-" + key} key={key}>
            <path d={d} />
          </clipPath>
        ))}
        <pattern
          id="mk-stock"
          width="39"
          height="44"
          patternUnits="userSpaceOnUse"
          viewBox="1119 740 39 44"
        >
          <use href="#mk-sheet" />
        </pattern>
        <clipPath id="mk-roof">
          <path d="M969 0L1672 -110V1H969Z" />
        </clipPath>
      </defs>
      <Merdeka />
      <Cutout shape="skyline" />
      <g className="mk-awning">
        <g clipPath="url(#mk-roof)">
          <use href="#mk-sheet" transform="scale(1 -1)" />
        </g>
        <path
          d="M969 0L1672 -110M973 1H1672"
          fill="none"
          stroke="var(--color-press-ink)"
          strokeWidth="12"
        />
        <path d="M969 0L1672 -110M973 1H1672" fill="none" stroke="currentColor" strokeWidth="5" />
      </g>
      <g className="mk-stars" fill="currentColor">
        {stars.map(([x, y, r], i) => (
          <path
            key={x}
            style={{ animationDelay: -(i * 0.73) + "s" }}
            d="M0 -2Q0 0 2 0Q0 0 0 2Q0 0 -2 0Q0 0 0 -2"
            transform={"translate(" + x + " " + y + ") scale(" + r + ")"}
          />
        ))}
      </g>
      <Railway />
      <g className="mk-fan">
        <FanBlades />
      </g>
      <Cat />
      <Laptop />
      <Lanyards />
      <Printer />
      <TehTarik />
      <path
        className="mk-moon-orbit"
        d="M953 90A38 8 -32 1 0 1013 51A38 8 -32 0 0 953 90"
        fill="none"
        stroke="currentColor"
        strokeDasharray="3 6"
        strokeWidth="1.5"
      />
      <g className="mk-supper" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
        <path d="M770 768l-13 -17m29 9l-2 -17m17 14l8 -17" />
        <path d="M1019 812l9 -20m4 28l21 -14m-15 28l22 -3" />
      </g>
    </svg>
  )
})
