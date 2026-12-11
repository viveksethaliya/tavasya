'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { RiAddLine } from '@remixicon/react'
import { MaskReveal } from '@/components/motion/reveal-text'

const EASE = [0.22, 1, 0.36, 1] as const

export function ArticleFaq({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0)
  const reduce = useReducedMotion()
  return (
    <section aria-labelledby="article-faq" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <MaskReveal>
          <h2 id="article-faq" className="text-3xl font-bold tracking-tight text-[#324E64] sm:text-4xl">
            Frequently asked questions
          </h2>
        </MaskReveal>
        <ul role="list" className="mt-8">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} className="relative">
                <motion.span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-px w-full origin-left bg-slate-300"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 0.9, ease: EASE, delay: i * 0.05 }}
                />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`article-faq-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="group flex w-full items-start justify-between gap-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3BA43]"
                >
                  <MaskReveal delay={0.05 + i * 0.05} className="flex-1">
                    <span className="block text-lg font-semibold leading-snug text-[#324E64]">{f.q}</span>
                  </MaskReveal>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-[4px] border border-slate-300 text-[#324E64] transition-colors duration-300 group-hover:border-[#F3BA43] group-hover:text-[#F3BA43]"
                  >
                    <RiAddLine
                      className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${isOpen ? 'rotate-45' : ''}`}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`article-faq-${i}`}
                      key="panel"
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-14 text-base leading-7 text-slate-600">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
          <li aria-hidden="true" className="relative h-px">
            <motion.span
              className="absolute inset-0 origin-left bg-slate-300"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
            />
          </li>
        </ul>
      </div>
    </section>
  )
}
