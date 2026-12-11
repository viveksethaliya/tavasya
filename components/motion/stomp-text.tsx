'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

/*
 * Timings measured frame-by-frame from the wave.video "Stomp" GIF (20 fps):
 *  - first word fades in over ~5 frames
 *  - a word is born by its width growing 0 -> full (text pinned to the right edge,
 *    so the last letters show first), 3 frames, then the space before it opens, 3 frames
 *  - a new line is born by its height growing 0 -> full (top of the text shows first), ~5 frames
 *  - the block stays centred the whole time, so words/lines already there slide over
 */
const SPEED = 3.6 // 1 = exact GIF speed (sentence completes in ~2s)
const START = 0.05
const FADE = 0.25 / SPEED
const WIDTH_T = 0.15 / SPEED
const GAP_T = 0.15 / SPEED
const LINE_T = 0.25 / SPEED
const PAD = 4 // px of breathing room so glyph tops/descenders are not clipped

type Measure = {
  lines: number[][] // word indexes per rendered line
  widths: number[]
  gap: number // width of the space between words
  lineH: number
}

export function StompText({ text, className }: { text: string; className?: string }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  const ref = useRef<HTMLHeadingElement>(null)
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([])
  const inView = useInView(ref, { once: true, amount: 'some', margin: '0px 0px -5% 0px' })
  const [m, setM] = useState<Measure | null>(null)
  const [bornLines, setBornLines] = useState<number[]>([])

  // Measure the finished sentence (in an invisible copy) so the animation can end exactly on it.
  useLayoutEffect(() => {
    if (reduce || !ref.current) return
    const measure = () => {
      const rects = wordRefs.current.map((el) => el?.getBoundingClientRect())
      if (rects.some((r) => !r)) return
      const r = rects as DOMRect[]
      const lines: number[][] = []
      let top = -Infinity
      r.forEach((rect, i) => {
        if (Math.abs(rect.top - top) > 4) {
          lines.push([])
          top = rect.top
        }
        lines[lines.length - 1].push(i)
      })
      const gaps: number[] = []
      lines.forEach((l) => {
        for (let k = 1; k < l.length; k++) gaps.push(r[l[k]].left - r[l[k - 1]].right)
      })
      const gap = gaps.length ? gaps.reduce((a, b) => a + b, 0) / gaps.length : 0
      const copy = ref.current!.firstElementChild as HTMLElement
      setM({
        lines,
        widths: r.map((x) => x.width),
        gap,
        lineH: copy.getBoundingClientRect().height / lines.length,
      })
    }
    measure()
    document.fonts?.ready.then(measure)
    const ro = new ResizeObserver(measure)
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [reduce, text])

  if (reduce) return <h2 className={className}>{text}</h2>

  // Start time of every word, in reading order.
  const start: number[] = []
  if (m) {
    let t = START
    m.lines.forEach((line) =>
      line.forEach((wi, k) => {
        start[wi] = t
        t += k === 0 ? (wi === 0 ? FADE : LINE_T) : WIDTH_T + GAP_T
      }),
    )
  }
  const play = inView && m !== null

  return (
    <h2 ref={ref} className={`relative ${className ?? ''}`} aria-label={text}>
      {/* Invisible copy: reserves the final size and is what we measure. */}
      <span aria-hidden="true" className="invisible block">
        {words.map((w, i) => (
          <span key={i}>
            {i > 0 && ' '}
            <span
              ref={(el) => {
                wordRefs.current[i] = el
              }}
            >
              {w}
            </span>
          </span>
        ))}
      </span>

      {m && (
        <span aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center">
          {m.lines.map((line, li) => (
            <motion.span
              key={li}
              className={`flex w-full items-start justify-center ${li === 0 || bornLines.includes(li) ? '' : 'overflow-hidden'}`}
              initial={{ height: li === 0 ? m.lineH : 0 }}
              animate={{ height: li === 0 || play ? m.lineH : 0 }}
              transition={{ height: { delay: li === 0 ? 0 : start[line[0]], duration: LINE_T, ease: 'easeOut' } }}
              onAnimationComplete={() => {
                if (play && li > 0) setBornLines((b) => (b.includes(li) ? b : [...b, li]))
              }}
            >
              {line.map((wi, k) => {
                const s = start[wi]
                const first = k === 0
                return (
                  <motion.span
                    key={wi}
                    className="inline-flex flex-none items-start justify-end overflow-hidden whitespace-nowrap"
                    style={{
                      height: m.lineH + PAD * 2,
                      lineHeight: `${m.lineH}px`,
                      paddingBlock: PAD,
                      marginBlock: -PAD,
                    }}
                    initial={{ width: first ? m.widths[wi] : 0, marginLeft: 0, opacity: wi === 0 ? 0 : 1 }}
                    animate={
                      play
                        ? { width: m.widths[wi], marginLeft: first ? 0 : m.gap, opacity: 1 }
                        : { width: first ? m.widths[wi] : 0, marginLeft: 0, opacity: wi === 0 ? 0 : 1 }
                    }
                    transition={{
                      width: { delay: s, duration: WIDTH_T, ease: 'easeOut' },
                      marginLeft: { delay: s + WIDTH_T, duration: GAP_T, ease: 'easeOut' },
                      opacity: { delay: s, duration: FADE },
                    }}
                  >
                    <span className="flex-none">{words[wi]}</span>
                  </motion.span>
                )
              })}
            </motion.span>
          ))}
        </span>
      )}
    </h2>
  )
}
