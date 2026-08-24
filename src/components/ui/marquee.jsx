import { cn } from '@/lib/utils'

/**
 * Marquee — infinitely scrolling horizontal ticker.
 * Props:
 *   className     – extra classes on the outer wrapper
 *   reverse       – scroll right-to-left instead of left-to-right
 *   pauseOnHover  – pause animation when hovered
 *   vertical      – scroll vertically instead
 *   repeat        – how many times to duplicate children (default 4)
 *   [--duration]  – CSS variable controlling speed (default 40s)
 *   [--gap]       – CSS variable controlling item gap  (default 1rem)
 */
export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}) {
  return (
    <div
      {...props}
      className={cn(
        'group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem]',
        {
          'flex-row': !vertical,
          'flex-col': vertical,
        },
        className
      )}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          className={cn('flex shrink-0 justify-around gap-[--gap]', {
            'animate-marquee flex-row': !vertical && !reverse,
            'animate-marquee-reverse flex-row': !vertical && reverse,
            'animate-marquee-vertical flex-col': vertical && !reverse,
            'animate-marquee-vertical-reverse flex-col': vertical && reverse,
            'group-hover:[animation-play-state:paused]': pauseOnHover,
          })}
        >
          {children}
        </div>
      ))}
    </div>
  )
}
