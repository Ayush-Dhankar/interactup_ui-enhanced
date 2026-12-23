import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

const buildKeyframes = (from, steps) => {
  const keys = new Set([...Object.keys(from), ...steps.flatMap((s) => Object.keys(s))])
  const keyframes = {}
  keys.forEach((k) => {
    keyframes[k] = [from[k], ...steps.map((s) => s[k])]
  })
  return keyframes
}

const DEFAULT_EASING = [0.16, 1, 0.3, 1]

/**
 * Viora UI — BlurText (adapted for InteractUp)
 * Animates text from a blurred, slightly offset state into sharp, visible text
 * on viewport entry. Supports word-by-word and letter-by-letter modes and
 * respects prefers-reduced-motion.
 */
export function BlurText({
  text = '',
  as = 'p',
  delay = 60,
  className = '',
  segmentClassName = '',
  animateBy = 'words',
  direction = 'bottom',
  threshold = 0.1,
  rootMargin = '0px 0px -24px 0px',
  animationFrom,
  animationTo,
  easing = DEFAULT_EASING,
  onAnimationComplete,
  stepDuration = 0.32,
  immediate = false,
}) {
  const reduce = useReducedMotion()
  const elements = useMemo(
    () => (animateBy === 'words' ? text.split(' ') : Array.from(text)),
    [animateBy, text]
  )
  const [inView, setInView] = useState(immediate)
  const ref = useRef(null)

  useEffect(() => {
    if (immediate || reduce) {
      setInView(true)
      return undefined
    }
    const el = ref.current
    if (!el) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(el)
        }
      },
      { threshold, rootMargin }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [immediate, reduce, threshold, rootMargin])

  const defaultFrom = useMemo(
    () =>
      direction === 'top'
        ? { filter: 'blur(10px)', opacity: 0, y: -22 }
        : { filter: 'blur(10px)', opacity: 0, y: 22 },
    [direction]
  )

  const defaultTo = useMemo(
    () => [
      {
        filter: 'blur(4px)',
        opacity: 0.65,
        y: direction === 'top' ? 3 : -3,
      },
      {
        filter: 'blur(0px)',
        opacity: 1,
        y: 0,
      },
    ],
    [direction]
  )

  const fromSnapshot = animationFrom ?? defaultFrom
  const toSnapshots = animationTo ?? defaultTo

  const animateKeyframes = useMemo(
    () => buildKeyframes(fromSnapshot, toSnapshots),
    [fromSnapshot, toSnapshots]
  )

  const stepCount = toSnapshots.length + 1
  const totalDuration = stepDuration * (stepCount - 1)
  const times = useMemo(
    () =>
      Array.from({ length: stepCount }, (_, i) =>
        stepCount === 1 ? 0 : i / (stepCount - 1)
      ),
    [stepCount]
  )

  const Tag = as

  if (reduce) {
    return <Tag className={cn(className, segmentClassName)}>{text}</Tag>
  }

  return (
    <Tag ref={ref} className={cn(className)}>
      {elements.map((segment, index) => {
        const spanTransition = {
          duration: totalDuration,
          times,
          delay: (index * delay) / 1000,
          ease: easing,
        }

        const isSpace = segment === ' '
        const trailingSpace = animateBy === 'words' && index < elements.length - 1

        return (
          <motion.span
            key={`${animateBy}-${index}-${segment}`}
            initial={fromSnapshot}
            animate={inView ? animateKeyframes : fromSnapshot}
            transition={spanTransition}
            onAnimationComplete={
              index === elements.length - 1 ? onAnimationComplete : undefined
            }
            className={cn('inline-block align-baseline', segmentClassName)}
            style={{
              willChange: inView ? 'auto' : 'transform, filter, opacity',
            }}
          >
            {isSpace ? '\u00A0' : segment}
            {trailingSpace ? '\u00A0' : null}
          </motion.span>
        )
      })}
    </Tag>
  )
}

export default BlurText
