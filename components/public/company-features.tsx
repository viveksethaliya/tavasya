'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { RiAddLine } from '@remixicon/react'
import { MaskReveal } from '@/components/motion/reveal-text'

const EASE = [0.22, 1, 0.36, 1] as const

const features = [
  {
    title: 'Advanced Cleaning Technology',
    sentence: 'Delivering next-generation cleaning systems designed for accuracy, efficiency, and reliability.',
    more: 'Our machines are engineered using advanced air, vibration, and grading mechanisms that ensure the removal of dust, stones, and impurities with exceptional precision. Whether for groundnuts or other agro-produce, Tavasya’s cleaning systems guarantee consistent results, minimal wastage, and superior output quality, helping you meet modern food safety and production standards.',
  },
  {
    title: 'End-to-End Engineering Excellence',
    sentence: 'From concept to commissioning, we provide fully integrated solutions tailored to your needs.',
    more: 'Our expert team ensures that every machine fits seamlessly into your workflow. With durable construction, user-friendly operation, and continuous performance monitoring, we help your facility achieve long-term productivity and peace of mind.',
  },
  {
    title: 'Sustainability & Customer Commitment',
    sentence: 'Innovating responsibly to create lasting value for customers and the planet.',
    more: 'Our focus goes beyond building machines. We create solutions that deliver long-term value and consistent performance. Each system is engineered for reliability, precision, and ease of operation, helping our customers achieve higher productivity and uncompromised quality.',
  },
]

export function CompanyFeatures() {
  const [open, setOpen] = useState(0)
  const reduce = useReducedMotion()
  const photoRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-9%', '9%'])

  return (
    <section className="flex min-h-svh items-center bg-[#1E3448] py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <MaskReveal>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">Why Tavasya</p>
            </MaskReveal>
            <MaskReveal delay={0.08} className="mt-3">
              <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                Our Company Features
              </h2>
            </MaskReveal>
            <MaskReveal delay={0.16} className="mt-6">
              <p className="max-w-lg text-base leading-7 text-slate-300">
                At Tavasya Machine Solutions, we combine engineering expertise with innovation to redefine the
                standards of agro-food cleaning and processing. From design to installation, every step reflects our
                commitment to quality, precision, and sustainability.
              </p>
            </MaskReveal>
            <div ref={photoRef} className="relative mt-8 hidden h-56 w-full overflow-hidden rounded-[4px] lg:block">
              <motion.div style={{ y: photoY }} className="absolute -inset-y-[12%] inset-x-0">
                <Image
                  src="/images/context/harvested-peanut-plant.webp"
                  alt="A peanut plant has been pulled from the soil, exposing multiple peanut pods attached to its roots."
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>

          <ul role="list" className="relative">
            {features.map((f, i) => {
              const isOpen = open === i
              return (
                <li key={f.title} className="relative">
                  <motion.span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-px w-full origin-left bg-white/20"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 1 }}
                    transition={{ duration: 1, ease: EASE, delay: i * 0.1 }}
                  />
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`feature-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex w-full items-start gap-5 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3BA43]"
                  >
                    <span className="flex-1">
                      <MaskReveal delay={0.1 + i * 0.1}>
                        <span className="block text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                          {f.title}
                        </span>
                      </MaskReveal>
                      <MaskReveal delay={0.18 + i * 0.1}>
                        <span className="mt-2 block text-base leading-7 text-slate-300">{f.sentence}</span>
                      </MaskReveal>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-8 w-8 flex-none items-center justify-center rounded-[4px] border border-white/25 text-white transition-colors duration-300 group-hover:border-[#F3BA43] group-hover:text-[#F3BA43]"
                    >
                      <RiAddLine
                        className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`feature-panel-${i}`}
                        key="panel"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 pr-14 text-base leading-7 text-slate-400">
                          {f.more}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
            <li aria-hidden="true" className="relative h-px">
              <motion.span
                className="absolute inset-0 origin-left bg-white/20"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 1 }}
                transition={{ duration: 1, ease: EASE, delay: 0.3 }}
              />
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
