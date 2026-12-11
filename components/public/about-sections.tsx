'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { RiSettings4Line, RiShieldStarLine } from '@remixicon/react'
import { MaskReveal } from '@/components/motion/reveal-text'
import { ParallaxImage } from '@/components/motion/parallax-image'
import { buttonVariants } from '@/components/ui/button'
import { HoverArrow } from '@/components/ui/hover-arrow'

const EASE = [0.22, 1, 0.36, 1] as const

function Line({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`absolute left-0 top-0 h-px w-full origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 1, ease: EASE, delay }}
    />
  )
}

const splits = [
  {
    image: '/images/context/peanut-processing-line.webp',
    alt: 'An industrial food-processing conveyor carrying a large quantity of processed peanuts.',
    Icon: RiSettings4Line,
    label: 'Built around you',
    title: 'Tailored Engineering Solutions',
    text: 'We listen. We design. We deliver. Tavasya puts customer needs at the center ensuring that every machine we build meets performance expectations and works seamlessly from day one.',
  },
  {
    image: '/images/context/rice-processing-line.webp',
    alt: 'An industrial machine dispensing a continuous stream of white rice grains.',
    Icon: RiShieldStarLine,
    label: 'Always improving',
    title: 'Adaptive Design & Technology',
    text: 'Markets change, raw produce varies; we adapt. Tavasya invests in research & prototyping to incorporate latest cleaning technologies, better materials, efficient layouts. This allows us to respond quickly to new industry needs or operational challenges.',
  },
]

export function SplitFeatures() {
  return (
    <section
      id="solutions"
      className="flex min-h-svh flex-col justify-center gap-y-12 bg-white py-16 sm:gap-y-16"
    >
      {splits.map((s, i) => (
        <div key={s.title}>
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-x-16 gap-y-10 px-6 lg:grid-cols-2 lg:px-8">
            <ParallaxImage
              src={s.image}
              alt={s.alt}
              sizes="(min-width: 1024px) 560px, 100vw"
              className={`h-72 sm:h-80 lg:h-[clamp(14rem,34svh,26rem)] ${i % 2 ? 'lg:order-2' : ''}`}
            />
            <div>
              <MaskReveal>
                <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">
                  <s.Icon className="h-5 w-5" aria-hidden="true" />
                  {s.label}
                </p>
              </MaskReveal>
              <MaskReveal delay={0.08} className="mt-3">
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#324E64] sm:text-4xl">{s.title}</h2>
              </MaskReveal>
              <MaskReveal delay={0.16} className="mt-5">
                <p className="max-w-xl text-base leading-7 text-slate-600">{s.text}</p>
              </MaskReveal>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}

function StoryBlock() {
  return (
    <>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-x-16 gap-y-12 px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <MaskReveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">Our story</p>
          </MaskReveal>
          <MaskReveal delay={0.08} className="mt-3">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              About Tavasya Machine Solutions
            </h2>
          </MaskReveal>
          <MaskReveal delay={0.16} className="mt-6">
            <p className="text-base leading-7 text-slate-300">
              Tavasya Machine Solutions is a forward-looking engineering company dedicated to transforming the agro-food
              sector with advanced cleaning and processing technologies. Founded with the vision to deliver innovation,
              reliability, and efficiency, we specialize in designing and manufacturing high-performance machines for
              agro-food cleaning.
            </p>
          </MaskReveal>
          <MaskReveal delay={0.22} className="mt-4">
            <p className="text-base leading-7 text-slate-300">
              Our solutions are built to meet the growing demand for quality, safety, and productivity in food
              processing. We provide end-to-end services covering design, manufacturing, installation, and lifetime
              support ensuring that our customers achieve seamless operations with maximum value.
            </p>
          </MaskReveal>
          <MaskReveal delay={0.28} className="mt-4">
            <p className="text-base font-semibold leading-7 text-white">
              At Tavasya, our purpose is simple yet powerful: to innovate for a cleaner and better future in food
              processing. Guided by principles of trust, precision, and customer-first values, we are committed to
              setting new benchmarks in agro-food technology while contributing to a more sustainable and efficient
              food supply chain.
            </p>
          </MaskReveal>
        </div>
        <ParallaxImage
          src="/images/context/wheat-grains-closeup.webp"
          alt="A close-up still-life photograph of wheat grains scattered across a dark wooden surface."
          sizes="(min-width: 1024px) 560px, 100vw"
          className="aspect-[4/3] w-full lg:aspect-auto lg:h-[clamp(16rem,42svh,28rem)]"
        />
      </div>
    </>
  )
}

const contact = [
  { label: 'Phone', value: '+91 75675 85555', href: 'tel:+917567585555' },
  { label: 'Email', value: 'info@tavasyamachines.com', href: 'mailto:info@tavasyamachines.com' },
  { label: 'Address', value: 'Shreenathji Nagar, Junagadh Road, Keshod, Gujarat, 362220' },
]

function ContactBlock() {
  return (
    <>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-x-16 gap-y-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
        <div>
          <MaskReveal>
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">Get in touch</h2>
          </MaskReveal>
          <MaskReveal delay={0.1} className="mt-6">
            <p className="max-w-md text-base leading-7 text-slate-300">
              Have questions? Want to see how Tavasya machines can elevate your operations? Drop us a message, request a
              quote, or visit our facility.
            </p>
          </MaskReveal>
          <MaskReveal delay={0.2} className="mt-8">
            <Link href="/contact" className={buttonVariants({ variant: 'gold', size: 'lg' })}>
              Contact Us <HoverArrow />
            </Link>
          </MaskReveal>
        </div>
        <ul role="list">
          {contact.map((c, i) => (
            <li key={c.label} className="relative grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[7rem_1fr]">
              <Line className="bg-white/20" delay={i * 0.08} />
              <MaskReveal delay={0.05 + i * 0.08}>
                <span className="text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">{c.label}</span>
              </MaskReveal>
              <MaskReveal delay={0.12 + i * 0.08}>
                {c.href ? (
                  <a href={c.href} className="text-lg text-white transition-colors hover:text-[#F3BA43]">
                    {c.value}
                  </a>
                ) : (
                  <span className="text-lg text-white">{c.value}</span>
                )}
              </MaskReveal>
            </li>
          ))}
          <li aria-hidden="true" className="relative h-px">
            <Line className="bg-white/20" delay={0.3} />
          </li>
        </ul>
      </div>
    </>
  )
}

/** About story and contact share one dark section: together if they fit a screen, stacked if not. */
export function AboutFinale() {
  return (
    <section className="flex min-h-svh flex-col justify-center gap-y-14 bg-[#1E3448] py-16 sm:gap-y-16 sm:py-20">
      <StoryBlock />
      <ContactBlock />
    </section>
  )
}
