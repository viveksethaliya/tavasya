import { useId } from 'react'
import { cn } from '@/lib/utils'

/**
 * Chevron that extends into an arrow on hover of the parent link/button.
 * Geometry copied from stripe.com's hover-arrow icon (5x8 chevron, clipped shaft).
 * The hover behaviour lives in globals.css (.hover-arrow).
 */
export function HoverArrow({ className }: { className?: string }) {
  const clipId = useId()
  return (
    <svg
      className={cn('hover-arrow h-2 w-[5px] overflow-visible', className)}
      width="5"
      height="8"
      fill="none"
      viewBox="0 0.5 5 8"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="12" height="9" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <g className="arrow-group">
          <rect className="shaft" x="-10" y="3.375" width="13" height="1.75" fill="currentColor" />
          <path
            d="M4.84766 3.63379L5.45898 4.25L4.84766 4.86621L1.24219 8.49902L0 7.2666L2.99316 4.24902L0 1.23242L1.24219 0L4.84766 3.63379Z"
            fill="currentColor"
          />
        </g>
      </g>
    </svg>
  )
}
