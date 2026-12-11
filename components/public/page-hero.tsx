'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { RiArrowDownSLine } from '@remixicon/react'
import { RevealText, FadeUp } from '@/components/motion/reveal-text'

/** Full-screen dark hero with a parallax background, for inner pages. */
export function PageHero({
  title,
  text,
  image,
  alt,
  nextId,
  imageClassName = 'opacity-30 mix-blend-overlay',
  eyebrow,
}: {
  title: string
  text: string
  image: string
  alt: string
  nextId: string
  /** Blend/opacity of the photo over the navy background. */
  imageClassName?: string
  /** Small line above the title, e.g. a back link. */
  eyebrow?: React.ReactNode
}) {
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      if (bgRef.current) bgRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.35}px, 0)`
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
        <Image src={image} alt={alt} fill sizes="100vw" className={`object-cover object-center ${imageClassName}`} priority />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#1E3448]/85 via-[#1E3448]/45 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pt-20 lg:px-8">
        <div className="max-w-4xl">
          {eyebrow && <div className="mb-6">{eyebrow}</div>}
          <RevealText
            as="h1"
            text={title}
            className="block text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          />
          <FadeUp delay={0.7}>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{text}</p>
          </FadeUp>
        </div>
      </div>
      <a
        href={`#${nextId}`}
        aria-label="Scroll to next section"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center text-white/80 transition-colors hover:text-[#F3BA43]"
      >
        <RiArrowDownSLine className="h-8 w-8 animate-bounce [animation-delay:0ms]" />
        <RiArrowDownSLine className="-mt-5 h-8 w-8 animate-bounce [animation-delay:150ms]" />
      </a>
    </section>
  )
}
