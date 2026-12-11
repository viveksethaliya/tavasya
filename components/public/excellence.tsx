'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { RiCheckDoubleLine, RiStarSLine } from '@remixicon/react'
import { MaskReveal } from '@/components/motion/reveal-text'
import { ExcellenceBackdrop } from '@/components/public/excellence-backdrop'

const points = [
  'Supporting cleaner, safer, and healthier food systems',
  'Innovative designs to meet tomorrow’s food challenges',
  'Scalable solutions for diverse food processing industries',
  'Enhancing productivity across the food supply chain',
]

const reviews = [
  {
    quote:
      'Tavasya’s cleaning system has completely optimized our processing line. The quality of the output and consistency we’ve achieved are unmatched. Their technology truly delivers on precision and performance.',
    author: 'Operations Head, Food Processing Company',
  },
  {
    quote:
      'We’ve been using Tavasya machines for over a year, and the reliability has been exceptional. From installation to after-sales support, their team is professional, prompt, and committed to long-term partnerships.',
    author: 'Plant Manager, FMCG Manufacturing Unit',
  },
  {
    quote:
      'The efficiency of our cleaning process improved significantly after integrating Tavasya’s solutions. The machines are well-engineered and built to handle continuous operations with zero compromise on quality.',
    author: 'Production Director, Agro-Food Industry',
  },
  {
    quote:
      'What sets Tavasya apart is their understanding of industrial needs. They customized the system to fit our existing setup perfectly. It’s rare to find such engineering precision and customer focus.',
    author: 'Procurement Lead, Food Ingredients Company',
  },
]

const REVIEW_MS = 6500

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, to])

  return (
    <span ref={ref} className="tabular-nums">
      {reduce ? to : n}+
    </span>
  )
}

function Reviews() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduce || paused) return
    const t = setTimeout(() => setI((v) => (v + 1) % reviews.length), REVIEW_MS)
    return () => clearTimeout(t)
  }, [i, paused, reduce])

  const r = reviews[i]
  return (
    <div
      className="rounded-[4px] bg-[#1E3448] p-7 sm:p-9"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <h3 className="text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">Client Reviews</h3>
      <div className="mt-5 min-h-[13rem] sm:min-h-[11rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={i}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -18 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-3 flex gap-1 text-[#F3BA43]" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((s) => (
                <RiStarSLine key={s} className="h-4 w-4" />
              ))}
            </div>
            <blockquote className="text-base leading-7 text-slate-200">“{r.quote}”</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-white">{r.author}</figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex gap-2" role="tablist" aria-label="Choose a review">
        {reviews.map((_, k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-label={`Review ${k + 1}`}
            onClick={() => setI(k)}
            className="group py-2"
          >
            <span
              className={`block h-[3px] rounded-full transition-all duration-300 ${
                k === i ? 'w-10 bg-[#F3BA43]' : 'w-5 bg-white/30 group-hover:bg-white/60'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}

export function Excellence() {
  const photoRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: sectionProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-9%', '9%'])

  return (
    <section ref={sectionRef} className="relative flex min-h-svh items-center overflow-hidden bg-white py-20 sm:py-24">
      <ExcellenceBackdrop progress={sectionProgress} />
      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-2 lg:items-center">
          <div>
            <MaskReveal>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">Expertise</p>
            </MaskReveal>
            <MaskReveal delay={0.08} className="mt-3">
              <h2
                aria-label="35+ Years of Engineering Excellence"
                className="text-4xl font-bold leading-tight tracking-tight text-[#324E64] sm:text-5xl"
              >
                <span aria-hidden="true">
                  <span className="text-[#F3BA43]">
                    <CountUp to={35} />
                  </span>{' '}
                  Years of Engineering Excellence
                </span>
              </h2>
            </MaskReveal>
            <MaskReveal delay={0.16} className="mt-6">
              <p className="max-w-xl text-base leading-7 text-slate-600">
                With decades of expertise in agro-food engineering, we bring trusted experience and proven innovation
                to every solution we create. Our machines are built to handle groundnuts, food grains, pulses,
                oilseeds, and spices/condiments, ensuring cleaner produce, safer operations, and lasting performance.
              </p>
            </MaskReveal>

            <div ref={photoRef} className="relative mt-8 h-60 w-full overflow-hidden rounded-[4px] sm:h-72">
              <motion.div style={{ y: photoY }} className="absolute -inset-y-[12%] inset-x-0">
                <Image
                  src="/images/context/raw-peanuts-closeup.webp"
                  alt="A close-up photograph showing a large quantity of raw shelled peanuts with reddish-brown skins."
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>

          <div>
            <MaskReveal>
              <h3 className="text-2xl font-bold tracking-tight text-[#324E64]">What We Stand For</h3>
            </MaskReveal>
            <MaskReveal delay={0.08} className="mt-3">
              <p className="text-base leading-7 text-slate-600">
                Our commitment lies in delivering trust through technology. Each of our solutions is crafted to ensure
                purity, performance, and perfection, redefining quality standards for the global food and FMCG
                industries.
              </p>
            </MaskReveal>
            <ul role="list" className="mt-6 space-y-3 text-slate-600">
              {points.map((item, k) => (
                <li key={item} className="flex gap-x-3">
                  <RiCheckDoubleLine className="mt-1 h-5 w-5 flex-none text-[#F3BA43]" aria-hidden="true" />
                  <MaskReveal delay={0.12 + k * 0.07}>
                    <span>{item}</span>
                  </MaskReveal>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Reviews />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
