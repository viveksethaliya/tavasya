'use client'

import Link from 'next/link'
import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { RiAddLine } from '@remixicon/react'
import { MaskReveal } from '@/components/motion/reveal-text'
import { buttonVariants } from '@/components/ui/button'
import { HoverArrow } from '@/components/ui/hover-arrow'

const EASE = [0.22, 1, 0.36, 1] as const

const faqs = [
  {
    q: 'What kinds of produce can your machines handle?',
    a: 'Our machines are built for groundnuts, food grains, pulses, oilseeds, and spices/condiments, cleaning and grading them for cleaner produce, safer operations, and lasting performance.',
  },
  {
    q: 'Which machines do you offer?',
    a: 'Our range covers cereal and grain cleaning, grading and sorting machines, elevators and conveyors, and peanut husk separation, including vibro destoners, pre-cleaners, gravity separators, graders, and Z-elevators. You can browse everything on our Products page.',
  },
  {
    q: 'Can a machine be customised to fit our existing line?',
    a: 'Yes. Every solution is tailored to your needs, from concept to commissioning, so each machine fits seamlessly into your existing workflow.',
  },
  {
    q: 'Do you help with installation and after-sales support?',
    a: 'Yes. Our team supports you from design through installation and beyond, with durable construction, user-friendly operation, and continuous performance monitoring.',
  },
  {
    q: 'How long has Tavasya been building machines?',
    a: 'We bring more than 35 years of engineering experience in agro-food cleaning and processing to every solution we create.',
  },
  {
    q: 'How do I request a quote or discuss my requirements?',
    a: 'Send us your requirements through the Contact page and our team will get back to you with the right solution for your plant.',
  },
]

export function Faq() {
  const [open, setOpen] = useState(0)
  const reduce = useReducedMotion()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <section className="flex min-h-svh items-center bg-[#1E3448] py-20 sm:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <MaskReveal>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">FAQs</p>
            </MaskReveal>
            <MaskReveal delay={0.08} className="mt-3">
              <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                Frequently asked questions
              </h2>
            </MaskReveal>
            <MaskReveal delay={0.16} className="mt-6">
              <p className="max-w-md text-base leading-7 text-slate-300">
                Can’t find what you’re looking for? Talk to our team and we’ll help you choose the right machine for
                your plant.
              </p>
            </MaskReveal>
            <MaskReveal delay={0.24} className="mt-8">
              <Link href="/contact" className={buttonVariants({ variant: 'gold', size: 'lg' })}>
                Contact Us <HoverArrow />
              </Link>
            </MaskReveal>
          </div>

          <ul role="list">
            {faqs.map((f, i) => {
              const isOpen = open === i
              return (
                <li key={f.q} className="relative">
                  <motion.span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-px w-full origin-left bg-white/20"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 1 }}
                    transition={{ duration: 1, ease: EASE, delay: i * 0.06 }}
                  />
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex w-full items-start justify-between gap-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3BA43]"
                  >
                    <MaskReveal delay={0.08 + i * 0.06} className="flex-1">
                      <span className="block text-lg font-semibold leading-snug text-white">{f.q}</span>
                    </MaskReveal>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-[4px] border border-white/25 text-white transition-colors duration-300 group-hover:border-[#F3BA43] group-hover:text-[#F3BA43]"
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
                        id={`faq-panel-${i}`}
                        key="panel"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 pr-14 text-base leading-7 text-slate-400">{f.a}</p>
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
                transition={{ duration: 1, ease: EASE, delay: 0.4 }}
              />
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
