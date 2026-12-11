'use client'

import { motion, useReducedMotion, useTransform, type MotionValue } from 'motion/react'

const NAVY = '#324E64'
const GOLD = '#F3BA43'

function star(cx: number, cy: number, R: number, r: number) {
  const pts: string[] = []
  for (let k = 0; k < 10; k++) {
    const a = ((-90 + k * 36) * Math.PI) / 180
    const rad = k % 2 === 0 ? R : r
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)} ${(cy + rad * Math.sin(a)).toFixed(2)}`)
  }
  return `M${pts.join('L')}Z`
}

function gearTeeth() {
  const d: string[] = []
  for (let k = 0; k < 8; k++) {
    const a = (k * 45 * Math.PI) / 180
    d.push(
      `M${(22 * Math.cos(a)).toFixed(2)} ${(22 * Math.sin(a)).toFixed(2)}L${(31 * Math.cos(a)).toFixed(2)} ${(31 * Math.sin(a)).toFixed(2)}`,
    )
  }
  return d.join('')
}

/* Symbols are drawn around (0,0) in a ~80 unit box. */
function Defs() {
  return (
    <defs>
      {/* Affirmation */}
      <g id="s-check">
        <circle r="30" />
        <path d="M-14 1L-4 11L16 -10" />
      </g>
      <g id="s-shield">
        <path d="M0 -36L28 -25V4C28 20 14 30 0 38C-14 30 -28 20 -28 4V-25Z" />
        <path d="M-12 2L-3 11L13 -9" />
      </g>
      {/* Quality */}
      <g id="s-medal">
        <circle cy="-10" r="22" />
        <path d={star(0, -10, 11, 4.6)} />
        <path d="M-13 9L-22 36L-8 29L0 39M13 9L22 36L8 29L0 39" />
      </g>
      <g id="s-star">
        <path d={star(0, 0, 30, 12.5)} />
      </g>
      <g id="s-seal">
        <path d={star(0, 0, 34, 28).replace(/Z$/, 'Z')} />
        <circle r="18" />
        <path d="M-8 1L-2 7L9 -6" />
      </g>
      {/* Experience */}
      <g id="s-trophy">
        <path d="M-16 -32H16V-9C16 5 8 13 0 13C-8 13 -16 5 -16 -9Z" />
        <path d="M-16 -25H-27C-27 -10 -21 -6 -14 -4M16 -25H27C27 -10 21 -6 14 -4" />
        <path d="M0 13V28M-9 28H9M-13 36H13" />
      </g>
      <g id="s-hourglass">
        <path d="M-17 -34H17M-17 34H17" />
        <path d="M-13 -34C-13 -9 0 -5 0 0C0 5 -13 9 -13 34M13 -34C13 -9 0 -5 0 0C0 5 13 9 13 34" />
      </g>
      <g id="s-gear">
        <circle r="22" />
        <circle r="9" />
        <path d={gearTeeth()} />
      </g>
      <g id="s-years">
        <circle r="34" />
        <circle r="28" opacity="0.5" />
        <text
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="22"
          fontWeight="800"
          fill="currentColor"
          stroke="none"
          style={{ fontFamily: 'var(--font-jakarta), sans-serif' }}
        >
          35+
        </text>
      </g>
    </defs>
  )
}

type Item = { id: string; x: number; y: number; r: number; s: number; c: string; o: number }

function Layer({ items, width }: { items: Item[]; width: number }) {
  return (
    <svg
      viewBox="0 0 1000 1000"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <Defs />
      <g strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
        {items.map((g, i) => (
          <use
            key={i}
            href={`#${g.id}`}
            stroke={g.c}
            color={g.c}
            opacity={g.o}
            transform={`translate(${g.x} ${g.y}) rotate(${g.r}) scale(${g.s})`}
          />
        ))}
      </g>
    </svg>
  )
}

// Far layer: big, faint, slow.
const FAR: Item[] = [
  { id: 's-shield', x: 70, y: 230, r: -10, s: 3.2, c: NAVY, o: 0.07 },
  { id: 's-trophy', x: 930, y: 760, r: 8, s: 3.4, c: NAVY, o: 0.07 },
  { id: 's-gear', x: 930, y: 170, r: 15, s: 3, c: NAVY, o: 0.07 },
  { id: 's-seal', x: 90, y: 820, r: 0, s: 3, c: NAVY, o: 0.07 },
  { id: 's-hourglass', x: 520, y: 940, r: 0, s: 2.4, c: NAVY, o: 0.05 },
]

// Near layer: smaller, brighter, faster.
const NEAR: Item[] = [
  { id: 's-check', x: 250, y: 70, r: 0, s: 1.1, c: GOLD, o: 0.5 },
  { id: 's-check', x: 880, y: 940, r: 0, s: 1.3, c: NAVY, o: 0.2 },
  { id: 's-check', x: 40, y: 560, r: 0, s: 0.9, c: GOLD, o: 0.45 },
  { id: 's-check', x: 960, y: 450, r: 0, s: 0.8, c: NAVY, o: 0.18 },
  { id: 's-check', x: 560, y: 960, r: 0, s: 0.8, c: GOLD, o: 0.45 },
  { id: 's-medal', x: 820, y: 60, r: 10, s: 1, c: NAVY, o: 0.2 },
  { id: 's-medal', x: 700, y: 950, r: 6, s: 0.9, c: GOLD, o: 0.45 },
  { id: 's-medal', x: 400, y: 60, r: -8, s: 0.8, c: NAVY, o: 0.18 },
  { id: 's-star', x: 330, y: 965, r: 12, s: 0.9, c: GOLD, o: 0.55 },
  { id: 's-star', x: 960, y: 290, r: -10, s: 0.8, c: GOLD, o: 0.5 },
  { id: 's-star', x: 30, y: 150, r: 8, s: 0.7, c: NAVY, o: 0.2 },
  { id: 's-star', x: 160, y: 950, r: -6, s: 0.6, c: NAVY, o: 0.18 },
  { id: 's-years', x: 930, y: 620, r: 0, s: 1.1, c: GOLD, o: 0.55 },
  { id: 's-hourglass', x: 50, y: 740, r: 14, s: 0.9, c: NAVY, o: 0.2 },
  { id: 's-hourglass', x: 150, y: 60, r: -10, s: 0.7, c: GOLD, o: 0.45 },
  { id: 's-gear', x: 480, y: 25, r: 0, s: 0.7, c: NAVY, o: 0.18 },
  { id: 's-gear', x: 940, y: 860, r: 20, s: 0.6, c: GOLD, o: 0.45 },
  { id: 's-trophy', x: 880, y: 130, r: 8, s: 0.7, c: GOLD, o: 0.4 },
]

export function ExcellenceBackdrop({ progress }: { progress: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const farY = useTransform(progress, [0, 1], reduce ? [0, 0] : [-60, 60])
  const nearY = useTransform(progress, [0, 1], reduce ? [0, 0] : [150, -150])
  return (
    <>
      <motion.div style={{ y: farY }} className="pointer-events-none absolute inset-x-0 -inset-y-[18%]">
        <Layer items={FAR} width={1.6} />
      </motion.div>
      <motion.div style={{ y: nearY }} className="pointer-events-none absolute inset-x-0 -inset-y-[18%]">
        <Layer items={NEAR} width={2.6} />
      </motion.div>
    </>
  )
}
