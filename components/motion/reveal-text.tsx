'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1] as const

/** Words slide up out of a mask, one after another ("appear by" reveal). Runs on load. */
export function RevealText({
  text,
  className,
  delay = 0,
  stagger = 0.07,
  as: Tag = 'span',
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  as?: 'span' | 'h1' | 'h2' | 'p'
}) {
  const reduce = useReducedMotion()
  const MotionTag = motion[Tag]
  if (reduce) return <Tag className={className}>{text}</Tag>
  return (
    <MotionTag className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * stagger }}
          >
            {word}
            {i < text.split(' ').length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}

/** Simple fade + rise on load. */
export function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/** "Appear by": content rises out of a mask when scrolled into view. */
export function MaskReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  // Watch the mask itself: the child sits clipped below it, so it can't trigger the observer.
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 'some' })
  if (reduce) return <div className={className}>{children}</div>
  return (
    <div ref={ref} className={`overflow-hidden pb-[0.15em] -mb-[0.15em] ${className ?? ''}`}>
      <motion.div
        initial={{ y: '115%' }}
        animate={{ y: inView ? 0 : '115%' }}
        transition={{ duration: 0.8, ease: EASE, delay }}
      >
        {children}
      </motion.div>
    </div>
  )
}
