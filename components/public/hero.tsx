'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { RiArrowDownSLine } from '@remixicon/react'
import { buttonVariants } from '@/components/ui/button'
import { HoverArrow } from '@/components/ui/hover-arrow'
import { RevealText, FadeUp } from '@/components/motion/reveal-text'

export function Hero() {
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.35}px, 0)`
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-[#1E3448]">
      <div ref={bgRef} className="absolute inset-x-0 -top-[10%] -bottom-[25%] will-change-transform">
        <Image
          src="/hero-bg.webp"
          alt="Advanced agro-food cleaning and sorting machine facility"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30 mix-blend-overlay"
          priority
        />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <RevealText
            as="h1"
            text="Advanced Agro-Processing Machines"
            className="block text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
          />
          <FadeUp delay={0.6}>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Engineering innovation, trust, and precision into every machine we build.
            </p>
          </FadeUp>
          <FadeUp delay={0.8} className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="/contact" className={buttonVariants({ variant: 'gold', size: 'lg' })}>
              Contact Us <HoverArrow />
            </Link>
            <Link href="/about" className={buttonVariants({ variant: 'outline-light', size: 'lg' })}>
              Explore Solutions <HoverArrow />
            </Link>
          </FadeUp>
        </div>
      </div>

      <a
        href="#features"
        aria-label="Scroll to next section"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center text-white/80 transition-colors hover:text-[#F3BA43]"
      >
        <RiArrowDownSLine className="h-8 w-8 animate-bounce [animation-delay:0ms]" />
        <RiArrowDownSLine className="-mt-5 h-8 w-8 animate-bounce [animation-delay:150ms]" />
      </a>
    </section>
  )
}
