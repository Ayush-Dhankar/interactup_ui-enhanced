import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useAnimate, useReducedMotion } from 'motion/react'
import { arc } from 'motion'
import { cn } from '@/lib/utils'

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

export function BounceSidebar({
  items,
  value,
  defaultValue = 0,
  onChange,
  dotColor = '#F2B84B',
  className,
  ...props
}) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const activeIndex = value ?? internalValue
  const reduce = useReducedMotion()

  const [dot, animate] = useAnimate()
  const itemRefs = useRef([])
  const prevY = useRef(null)

  const [dotSize, setDotSize] = useState(6)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const dpr = window.devicePixelRatio || 1
    setDotSize(Math.round(6 * dpr) / dpr)
  }, [])

  useIsomorphicLayoutEffect(() => {
    let cancelled = false
    const snap = () => {
      const el = itemRefs.current[activeIndex]
      if (cancelled || !el || !dot.current) return
      const dpr = window.devicePixelRatio || 1
      const size = Math.round(6 * dpr) / dpr
      const toY = Math.round((el.offsetTop + el.offsetHeight / 2 - size / 2) * dpr) / dpr
      animate(dot.current, { x: 0, y: toY }, { duration: 0 })
      prevY.current = toY
      setReady(true)
    }
    snap()
    const raf = requestAnimationFrame(snap)
    document.fonts?.ready.then(snap)
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = itemRefs.current[activeIndex]
    if (!el || !dot.current) return
    const dpr = window.devicePixelRatio || 1
    const toY = Math.round((el.offsetTop + el.offsetHeight / 2 - dotSize / 2) * dpr) / dpr

    if (prevY.current === null) {
      animate(dot.current, { x: 0, y: toY }, { duration: 0 })
      prevY.current = toY
      return
    }
    const delta = toY - prevY.current
    prevY.current = toY
    if (delta === 0) return

    if (reduce) {
      animate(dot.current, { x: 0, y: toY }, { duration: 0 })
      return
    }
    const path = arc({
      strength: Math.min(0.8, 14 / Math.abs(delta)),
      direction: delta > 0 ? 'ccw' : 'cw',
    })
    animate(dot.current, { x: 0, y: toY }, { duration: 0.25, ease: 'easeOut', path })
  }, [activeIndex, animate, dot, dotSize, reduce])

  const select = (index) => {
    if (value === undefined) setInternalValue(index)
    onChange?.(index)
  }

  return (
    <ul
      data-slot="bounce-sidebar"
      className={cn(
        'relative flex flex-col gap-1 rounded-2xl border border-paper/10 bg-night/75 py-2.5 pl-6 pr-3.5 shadow-lg backdrop-blur-md',
        className
      )}
      {...props}
    >
      <span
        ref={dot}
        aria-hidden
        className="absolute left-2.5 top-0 rounded-full transition-opacity duration-150"
        style={{ width: dotSize, height: dotSize, backgroundColor: dotColor, opacity: ready ? 1 : 0 }}
      />
      {items.map((label, index) => {
        const isActive = index === activeIndex
        return (
          <li
            key={label}
            ref={(el) => {
              itemRefs.current[index] = el
            }}
          >
            <motion.button
              type="button"
              data-active={isActive}
              aria-current={isActive ? 'true' : undefined}
              onClick={() => select(index)}
              className={cn(
                'flex w-full cursor-pointer items-center rounded-lg px-1.5 py-1 text-left text-sm font-medium transition-colors duration-200',
                isActive ? 'text-foreground' : 'text-foreground/60 hover:text-foreground/85'
              )}
            >
              {label}
            </motion.button>
          </li>
        )
      })}
    </ul>
  )
}

export default BounceSidebar
