'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { RiMailLine, RiMapPinLine, RiPhoneLine, RiTeamLine } from '@remixicon/react'
import { MaskReveal } from '@/components/motion/reveal-text'
import { buttonVariants } from '@/components/ui/button'
import { HoverArrow } from '@/components/ui/hover-arrow'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

const EASE = [0.22, 1, 0.36, 1] as const
const ADDRESS = 'Shreenathji Nagar, Junagadh Road, Keshod, Gujarat, 362220'
const TO = 'info@tavasyamachines.com'

const details = [
  { label: 'Address', Icon: RiMapPinLine, value: ADDRESS, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`, external: true },
  { label: 'Official email', Icon: RiMailLine, value: TO, href: `mailto:${TO}` },
  { label: 'Talk to an expert', Icon: RiPhoneLine, value: '+91 75675 85555', href: 'tel:+917567585555' },
  { label: 'Email our team', Icon: RiTeamLine, value: 'tavasyamachines@gmail.com', href: 'mailto:tavasyamachines@gmail.com' },
]

const field = 'rounded-[4px] border-slate-300 bg-white focus-visible:border-[#324E64]'

export function ContactSection() {
  const [opened, setOpened] = useState(false)

  // No server: the message is handed to the visitor's own email app, addressed to the team.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const get = (k: string) => String(f.get(k) ?? '').trim()
    const lines = [get('message'), '', '—', `Name: ${get('name')}`, `Email: ${get('email')}`]
    if (get('phone')) lines.push(`Phone: ${get('phone')}`)
    if (get('company')) lines.push(`Company: ${get('company')}`)
    const subject = `Website enquiry from ${get('name')}`
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
    setOpened(true)
  }

  return (
    <section id="contact-details" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-16 gap-y-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:px-8">
        <div>
          <MaskReveal>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#324E64] sm:text-4xl">Contact Us</h2>
          </MaskReveal>
          <ul role="list" className="mt-8">
            {details.map(({ label, Icon, value, href, external }, i) => (
              <li key={label} className="relative flex gap-x-4 py-5">
                <motion.span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-px w-full origin-left bg-slate-300"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 0.9, ease: EASE, delay: i * 0.07 }}
                />
                <Icon className="mt-0.5 h-6 w-6 flex-none text-[#F3BA43]" aria-hidden="true" />
                <div>
                  <MaskReveal delay={0.05 + i * 0.07}>
                    <p className="text-sm font-semibold text-[#324E64]">{label}</p>
                  </MaskReveal>
                  <MaskReveal delay={0.12 + i * 0.07}>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-base leading-7 text-slate-600 transition-colors hover:text-[#324E64] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3BA43]"
                    >
                      {value}
                    </a>
                  </MaskReveal>
                </div>
              </li>
            ))}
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

        <motion.div
          className="rounded-[4px] border border-slate-200 bg-white p-7 sm:p-10"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <h2 className="text-2xl font-bold tracking-tight text-[#324E64]">Send us a message</h2>
          <form onSubmit={onSubmit} className="mt-8 space-y-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input className={cn('mt-2', field)} type="text" name="name" id="name" autoComplete="name" required />
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input className={cn('mt-2', field)} type="email" name="email" id="email" autoComplete="email" required />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input className={cn('mt-2', field)} type="tel" name="phone" id="phone" autoComplete="tel" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="company">Company</Label>
                <Input className={cn('mt-2', field)} type="text" name="company" id="company" autoComplete="organization" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea className={cn('mt-2', field)} name="message" id="message" rows={5} required />
              </div>
            </div>
            <button type="submit" className={cn(buttonVariants({ variant: 'gold', size: 'lg' }), 'w-full sm:w-auto')}>
              Send Message <HoverArrow />
            </button>
            {opened && (
              <p role="status" className="rounded-[4px] border border-[#F3BA43]/60 bg-[#F3BA43]/10 p-4 text-sm leading-6 text-[#324E64]">
                Your email app should now open with your message ready to send. If nothing opens, write to us at{' '}
                <a className="font-semibold underline" href={`mailto:${TO}`}>
                  {TO}
                </a>
                .
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  )
}
