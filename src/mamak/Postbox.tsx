// A two-ink drawing. The letters move separately from the postbox and its printed shadow.
function FlyingLetter() {
  return (
    <g strokeWidth="2.5">
      <g className="mk-wings">
        <path d="M-18 3Q-33 3-36-4L-32-4Q-42-8-43-16L-37-14Q-48-22-45-29Q-25-22-16-10Z" />
        <path d="M18 3Q33 3 36-4L32-4Q42-8 43-16L37-14Q48-22 45-29Q25-22 16-10Z" />
        <path d="M-36-16L-24-9M-32-6L-24-3M36-16L24-9M32-6L24-3" strokeWidth="1.5" />
      </g>
      <path d="M-21-13L21-14L22 13L-22 14Z" />
      <path d="M-20 12L-6 0M20 12L6 0M-20-12L0 4L21-13" fill="none" />
    </g>
  )
}

function Hibiscus() {
  return (
    <g strokeWidth="1.4">
      {[0, 72, 144, 216, 288].map((angle) => (
        <g key={angle} transform={"rotate(" + angle + ")"}>
          <path d="M0 1Q-14-8-9-16Q-9-20-4-19Q0-23 3-19Q9-20 9-15Q10-8 0 1Z" />
          <path d="M0 0L-4-12M0 0L1-15M0 0L5-10" strokeWidth=".9" />
        </g>
      ))}
      <path d="M-1 1Q9-2 19-16" strokeWidth="2.5" fill="none" />
      <path d="M12-12L18-9M15-16L21-13M17-19L22-16" strokeWidth="2" />
    </g>
  )
}

export default function Postbox() {
  const ink = "var(--color-press-ink)"
  const stock = "var(--color-press-stock)"
  return (
    <svg
      className="mk-postbox"
      aria-hidden="true"
      viewBox="0 0 430 286"
      stroke={ink}
      fill={stock}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.7"
    >
      <defs>
        <pattern
          id="mk-pos-hatch"
          patternUnits="userSpaceOnUse"
          width="5"
          height="6"
          patternTransform="rotate(32)"
        >
          <path d="M1 0V6" strokeWidth="1.6" />
        </pattern>
        <pattern
          id="mk-pos-fleck"
          width="19"
          height="23"
          patternUnits="userSpaceOnUse"
          fill={stock}
          stroke="none"
        >
          <circle cx="1" cy="5" r=".7" />
          <circle cx="12" cy="2" r=".65" />
          <circle cx="8" cy="12" r=".9" />
          <circle cx="16" cy="15" r=".5" />
          <circle cx="3" cy="20" r=".75" />
        </pattern>
        <path id="mk-pos-star" fill={ink} stroke="none" d="M0-9Q1-1 8 0Q1 1 0 9Q-1 1-8 0Q-1-1 0-9" />
        <g id="mk-pos-leaf">
          <path d="M0 0Q-16-20-5-46Q13-32 0 0Z" fill={ink} />
          <path d="M0-3L-4-36M-2-18L-7-23M-2-14L3-24M-3-24L1-30" stroke={stock} strokeWidth="1.1" />
        </g>
      </defs>

      {/* The looping postmark trail ends at the paper aeroplane. */}
      <path
        className="mk-post-route"
        d="M207 119C254 98 235 48 301 47C353 46 315 90 303 61C295 41 325 22 362 28"
        strokeDasharray="4 5"
        strokeWidth="2"
        fill="none"
      />
      <g className="mk-paper-plane">
        <path d="M349 22L406 10L367 51L365 32Z" />
        <path d="M366 33L405 10L378 40L367 51Z" fill={ink} />
        <path d="M371 33L406 10L391 47Z" />
      </g>
      <use href="#mk-pos-star" transform="translate(109 39)" />
      <use href="#mk-pos-star" transform="translate(226 34) scale(.7)" />
      <use href="#mk-pos-star" transform="translate(354 92) scale(.88)" />
      <use href="#mk-pos-star" transform="translate(280 167) scale(.65)" />
      <use href="#mk-pos-star" transform="translate(59 161) scale(.6)" />
      <g transform="translate(285 114) rotate(15)">
        <g className="mk-letter-one">
          <FlyingLetter />
        </g>
      </g>
      <g transform="translate(367 157) rotate(-13) scale(.67)">
        <g className="mk-letter-two">
          <FlyingLetter />
        </g>
      </g>
      <path d="M231 116L249 112M238 122L251 117M321 160L331 159M325 165L333 163" strokeWidth="1.7" />

      {/* A street-side postbox, with a ribbed hood and a shaded side panel. */}
      <path d="M29 258Q154 219 354 260Q230 279 29 258" fill="url(#mk-pos-hatch)" stroke="none" />
      <path
        d="M24 260Q162 231 346 259M76 268L94 266M182 272L233 270M290 265L330 263M358 260L367 261"
        strokeWidth="1.8"
        fill="none"
      />
      <g transform="rotate(-3 158 167)">
        <path d="M102 237L183 245L224 238V251L183 260L102 252Z" fill={ink} />
        <path d="M108 92L181 97L219 88V238L182 248L108 240Z" />
        <path d="M181 97L219 88V238L182 248Z" fill="url(#mk-pos-hatch)" />
        <path d="M187 108L213 102V228L188 234Z" strokeWidth="1.8" fill="none" />
        <path d="M108 92L181 98L182 248L108 240Z" fill={ink} />
        <path d="M108 92L181 98L182 248L108 240Z" fill="url(#mk-pos-fleck)" />
        <path
          d="M115 145L174 150V238L115 232ZM108 244L181 251L221 243M113 111L174 116"
          stroke={stock}
          strokeWidth="1.5"
          fill="none"
        />
        <path d="M100 100Q105 63 141 59L180 54Q212 52 224 93L182 103Z" />
        <path d="M143 59Q179 60 182 104L224 93Q216 53 184 54Z" fill="url(#mk-pos-hatch)" />
        <path d="M107 93Q135 40 171 89L167 83M111 94Q136 52 167 91" fill="none" strokeWidth="1.6" />
        <path d="M97 95L182 100L226 90V101L182 110L97 105Z" />
        <path d="M99 100L181 105L224 96" fill="none" strokeWidth="1.8" />
        <path d="M112 120L172 123L173 136L111 132Z" stroke={stock} fill={stock} />
        <path d="M115 125L169 128" strokeWidth="4" />
        <g fill={stock} stroke="none">
          <text
            x="144"
            y="174"
            textAnchor="middle"
            transform="rotate(4 144 174)"
            fontFamily="var(--press)"
            fontSize="20"
            fontWeight="800"
          >
            POS
          </text>
          <path d="M147 182A14 14 0 1 0 151 205A12 12 0 1 1 147 182Z" />
          <path d="M152 184L154 190L161 191L155 194L157 201L152 197L146 201L148 195L142 191L149 190Z" />
          <path d="M124 218L166 221V225L124 222Z" />
        </g>
        <path d="M187 118L196 115M187 124L196 121M187 130L196 127" strokeWidth="2" />
        <g transform="translate(135 102) rotate(-14) scale(.86)">
          <g className="mk-letter-slot">
            <FlyingLetter />
          </g>
        </g>
      </g>

      {/* Roadside hibiscus and grass. */}
      <g fill="none">
        <path d="M59 252Q62 215 92 206M73 251Q84 228 102 231M253 252Q281 228 264 200M248 252Q246 228 226 218M274 253Q293 217 320 232" />
        <path
          d="M27 257L15 240M32 254L29 232M39 249L44 236M301 250L309 240M310 252L321 246M336 254L345 243M89 245L92 237"
          strokeWidth="2"
        />
      </g>
      <use href="#mk-pos-leaf" transform="translate(62 253) rotate(-46) scale(.93)" />
      <use href="#mk-pos-leaf" transform="translate(67 251) rotate(26) scale(.82)" />
      <use href="#mk-pos-leaf" transform="translate(66 237) rotate(-13) scale(.7)" />
      <use href="#mk-pos-leaf" transform="translate(250 251) rotate(-27) scale(1.13)" />
      <use href="#mk-pos-leaf" transform="translate(259 251) rotate(18) scale(.84)" />
      <use href="#mk-pos-leaf" transform="translate(266 247) rotate(53)" />
      <use href="#mk-pos-leaf" transform="translate(239 249) rotate(-54) scale(.72)" />
      <g transform="translate(87 207) rotate(-30) scale(.84)">
        <Hibiscus />
      </g>
      <g transform="translate(264 199) rotate(9) scale(1.21)">
        <Hibiscus />
      </g>
      <g transform="translate(316 232) rotate(48) scale(.7)">
        <Hibiscus />
      </g>
    </svg>
  )
}
