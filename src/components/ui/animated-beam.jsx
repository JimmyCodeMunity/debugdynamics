import { useEffect, useId, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

/**
 * AnimatedBeam — draws an animated SVG beam between two ref elements.
 */
export function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 3,
  delay = 0,
  pathColor = 'gray',
  pathWidth = 2,
  pathOpacity = 0.2,
  gradientStartColor = '#1bbde4',
  gradientStopColor = '#a78bfa',
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
  className,
}) {
  const id = useId()
  const [pathD, setPathD] = useState('')
  const [svgDims, setSvgDims] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const update = () => {
      const container = containerRef?.current
      const from = fromRef?.current
      const to = toRef?.current
      if (!container || !from || !to) return

      const cRect = container.getBoundingClientRect()
      const fRect = from.getBoundingClientRect()
      const tRect = to.getBoundingClientRect()

      const x1 = fRect.left - cRect.left + fRect.width / 2 + startXOffset
      const y1 = fRect.top - cRect.top + fRect.height / 2 + startYOffset
      const x2 = tRect.left - cRect.left + tRect.width / 2 + endXOffset
      const y2 = tRect.top - cRect.top + tRect.height / 2 + endYOffset

      const cx = (x1 + x2) / 2
      const cy = (y1 + y2) / 2 - curvature

      setSvgDims({ width: cRect.width, height: cRect.height })
      setPathD(`M ${x1},${y1} Q ${cx},${cy} ${x2},${y2}`)
    }

    update()
    const ro = new ResizeObserver(update)
    if (containerRef?.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [containerRef, fromRef, toRef, curvature, startXOffset, startYOffset, endXOffset, endYOffset])

  const gradId = `beam-grad-${id}`
  const maskId = `beam-mask-${id}`

  return (
    <svg
      fill="none"
      width={svgDims.width}
      height={svgDims.height}
      xmlns="http://www.w3.org/2000/svg"
      className={cn('pointer-events-none absolute left-0 top-0 overflow-visible', className)}
      style={{ zIndex: 0 }}
    >
      <defs>
        <linearGradient
          id={gradId}
          gradientUnits="userSpaceOnUse"
          x1={reverse ? '100%' : '0%'}
          x2={reverse ? '0%' : '100%'}
        >
          <stop stopColor={gradientStartColor} stopOpacity="0" offset="0%" />
          <stop stopColor={gradientStartColor} offset="32.5%" />
          <stop stopColor={gradientStopColor} offset="67.5%" />
          <stop stopColor={gradientStopColor} stopOpacity="0" offset="100%" />
        </linearGradient>
      </defs>
      {/* Static path */}
      <path d={pathD} stroke={pathColor} strokeWidth={pathWidth} strokeOpacity={pathOpacity} fill="none" />
      {/* Animated beam */}
      <motion.path
        d={pathD}
        stroke={`url(#${gradId})`}
        strokeWidth={pathWidth}
        fill="none"
        strokeLinecap="round"
        initial={{ strokeDasharray: '0 1', strokeDashoffset: 0 }}
        animate={{ strokeDasharray: ['0 1', '0.2 0.8', '0 1'], strokeDashoffset: [0, reverse ? 1 : -1] }}
        transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
      />
    </svg>
  )
}

/**
 * Circle — icon node used in beam diagrams
 */
export function Circle({ ref: forwardedRef, className, children }) {
  return (
    <div
      ref={forwardedRef}
      className={cn(
        'z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white p-2 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]',
        className
      )}
    >
      {children}
    </div>
  )
}
