'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { StompText } from '@/components/motion/stomp-text'
import { MaskReveal } from '@/components/motion/reveal-text'

const features = [
  {
    name: 'Cereal & Grain Cleaning',
    icon: '/icons/image.webp',
    detail:
      'Vibro destoners, pre-cleaners and gravity separators that strip stones, dust and light impurities from wheat, rice, pulses and oilseeds.',
  },
  {
    name: 'Grading & Sorting Machines',
    icon: '/icons/image1.webp',
    detail:
      'Round graders and vibrating classifiers that sort groundnuts and grains by size, so every lot is uniform and ready for processing and packing.',
  },
  {
    name: 'Elevators & Conveyors',
    icon: '/icons/elevator-conveyor.svg',
    detail:
      'Z-elevators and conveyors that carry product gently between machines, keeping the line running continuously with minimal breakage.',
  },
  {
    name: 'Peanut Husk Separator',
    icon: '/icons/image2.webp',
    detail:
      'Water-spraying rollers and husk separators that lift skins and husk away cleanly while protecting the quality of the kernel.',
  },
]

const EASE = [0.22, 1, 0.36, 1] as const

const NAVY = '#324E64'
const GOLD = '#F3BA43'

/** Groundnut shell: two lobes, pinched waist, dotted texture. */
const PEANUT =
  'M-40 0 C-40 -16 -26 -22 -14 -18 C-6 -15 -4 -12 0 -12 C4 -12 6 -15 14 -18 C26 -22 40 -16 40 0 C40 16 26 22 14 18 C6 15 4 12 0 12 C-4 12 -6 15 -14 18 C-26 22 -40 16 -40 0 Z'
const PEANUT_DOTS = [
  [-26, -6], [-18, 2], [-26, 6], [-10, -5], [-12, 7], [26, -6], [18, 2], [26, 6], [10, -5], [12, 7], [0, 0],
]

function Peanut() {
  return (
    <g id="peanut">
      <path d={PEANUT} />
      {PEANUT_DOTS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.3" fill="currentColor" stroke="none" />
      ))}
    </g>
  )
}

/** Slender rice grain. */
function Rice() {
  return (
    <g id="rice">
      <path d="M-30 0 C-16 -10 16 -10 30 0 C16 10 -16 10 -30 0 Z" />
      <path d="M-18 0 H18" opacity="0.6" />
    </g>
  )
}

/** Wheat ear on a stalk with two leaves. Base at (0,0), grows upward. */
function Wheat() {
  const rows = [0, 1, 2, 3, 4, 5, 6]
  return (
    <g id="wheat">
      <path d="M0 0 C-4 -140 4 -280 0 -460" />
      <path d="M0 -70 C60 -110 96 -190 86 -280" />
      <path d="M0 -130 C-54 -170 -84 -230 -78 -300" />
      {rows.map((i) => {
        const y = -300 - i * 26
        return (
          <g key={i}>
            <ellipse cx="-10" cy={y} rx="8" ry="18" transform={`rotate(-24 -10 ${y})`} />
            <ellipse cx="10" cy={y} rx="8" ry="18" transform={`rotate(24 10 ${y})`} />
            {/* awns start exactly at each grain's tip and follow its tilt */}
            <path d={`M-17.3 ${y - 16.4} L-36.8 ${y - 60.3} M17.3 ${y - 16.4} L36.8 ${y - 60.3}`} opacity="0.7" />
          </g>
        )
      })}
      <ellipse cx="0" cy="-494" rx="8" ry="20" />
      <path d="M0 -514 L0 -566" opacity="0.7" />
    </g>
  )
}

const svgBase = {
  viewBox: '0 0 1000 1000',
  fill: 'none',
  preserveAspectRatio: 'xMidYMid slice',
  className: 'h-full w-full',
  'aria-hidden': true,
} as const

/** Far layer: large, faint wheat stalks framing the section. */
function FarLayer() {
  return (
    <svg {...svgBase}>
      <defs>
        <Wheat />
      </defs>
      <g stroke={NAVY} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.16" vectorEffect="non-scaling-stroke">
        <use href="#wheat" transform="translate(80 1040) rotate(10) scale(1.6)" />
        <use href="#wheat" transform="translate(930 1060) rotate(-13) scale(1.8)" />
        <use href="#wheat" transform="translate(260 1100) rotate(24) scale(1)" opacity="0.7" />
        <use href="#wheat" transform="translate(760 1100) rotate(-26) scale(1.1)" opacity="0.7" />
      </g>
    </svg>
  )
}

/** Near layer: groundnuts and rice grains scattered along the edges. */
function NearLayer() {
  const peanuts = [
    { x: 90, y: 720, r: -25, s: 1.4, c: GOLD, o: 0.6 },
    { x: 910, y: 200, r: 30, s: 1.2, c: GOLD, o: 0.55 },
    { x: 60, y: 260, r: 70, s: 0.9, c: NAVY, o: 0.28 },
    { x: 940, y: 560, r: -40, s: 1.5, c: NAVY, o: 0.24 },
    { x: 190, y: 860, r: 15, s: 1, c: GOLD, o: 0.5 },
    { x: 830, y: 880, r: -20, s: 0.9, c: NAVY, o: 0.26 },
  ]
  const rice = [
    { x: 240, y: 130, r: -20, s: 1.1, c: NAVY, o: 0.32 },
    { x: 860, y: 780, r: 35, s: 1.3, c: GOLD, o: 0.55 },
    { x: 40, y: 480, r: 80, s: 1, c: NAVY, o: 0.28 },
    { x: 960, y: 380, r: 10, s: 1.1, c: GOLD, o: 0.5 },
    { x: 300, y: 900, r: -50, s: 0.9, c: NAVY, o: 0.28 },
    { x: 780, y: 100, r: 60, s: 1, c: NAVY, o: 0.28 },
    { x: 150, y: 540, r: -10, s: 0.8, c: GOLD, o: 0.45 },
    { x: 880, y: 680, r: 55, s: 0.8, c: NAVY, o: 0.26 },
  ]
  return (
    <svg {...svgBase}>
      <defs>
        <Peanut />
        <Rice />
      </defs>
      <g strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {peanuts.map((g, i) => (
          <use
            key={`p${i}`}
            href="#peanut"
            stroke={g.c}
            color={g.c}
            opacity={g.o}
            transform={`translate(${g.x} ${g.y}) rotate(${g.r}) scale(${g.s})`}
          />
        ))}
        {rice.map((g, i) => (
          <use
            key={`r${i}`}
            href="#rice"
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

export function Features() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // Two layers drifting at different speeds.
  const farY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-70, 70])
  const nearY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [160, -160])

  return (
    <section
      id="features"
      ref={ref}
      className="relative flex min-h-svh items-center overflow-hidden bg-slate-50 pb-12 pt-24"
    >
      <motion.div style={{ y: farY }} className="pointer-events-none absolute inset-x-0 -inset-y-[18%]">
        <FarLayer />
      </motion.div>
      <motion.div style={{ y: nearY }} className="pointer-events-none absolute inset-x-0 -inset-y-[18%]">
        <NearLayer />
      </motion.div>

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-8">
        <StompText
          text="Every solution we engineer is built to reduce waste, enhance food safety, and create a more sustainable path for the agro-food industry"
          className="mx-auto max-w-3xl text-center text-3xl font-bold tracking-tight text-[#324E64] sm:text-4xl"
        />

        <ul role="list" className="mx-auto mt-10 max-w-4xl">
          {features.map((feature, i) => (
            <li key={feature.name} className="group relative">
              <motion.span
                aria-hidden="true"
                className="absolute left-0 top-0 h-px w-full origin-left bg-slate-300"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 1, ease: EASE }}
              />
              <div className="flex items-start gap-5 py-5 sm:gap-8">
                <motion.div
                  className="relative h-14 w-14 flex-none overflow-hidden rounded-[4px] bg-white p-3 ring-1 ring-slate-200 transition-colors duration-300 group-hover:bg-[#F3BA43]/15 sm:h-16 sm:w-16"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <Image
                    src={feature.icon}
                    alt=""
                    fill
                    sizes="64px"
                    unoptimized={feature.icon.endsWith('.svg')}
                    className="object-contain p-2"
                  />
                </motion.div>
                <div className="grid min-w-0 flex-1 gap-x-10 gap-y-2 sm:grid-cols-[15rem_1fr]">
                  <MaskReveal delay={0.05 + i * 0.03}>
                    <h3 className="text-xl font-bold leading-snug tracking-tight text-[#324E64]">{feature.name}</h3>
                  </MaskReveal>
                  <MaskReveal delay={0.15 + i * 0.03}>
                    <p className="text-base leading-7 text-slate-600">{feature.detail}</p>
                  </MaskReveal>
                </div>
              </div>
            </li>
          ))}
          <li aria-hidden="true" className="relative h-px">
            <motion.span
              className="absolute inset-0 origin-left bg-slate-300"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 1, ease: EASE }}
            />
          </li>
        </ul>
      </div>
    </section>
  )
}
