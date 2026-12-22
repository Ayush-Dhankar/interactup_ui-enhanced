import * as React from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react'
import { cn } from '@/lib/utils'

const EASE_IN_OUT = [0.65, 0, 0.35, 1]
const EASE_OUT = [0.22, 1, 0.36, 1]
const SIZE_SPRING = { type: 'spring', bounce: 0.16, duration: 0.5 }
const LABEL_CROSSFADE = { duration: 0.22, ease: EASE_OUT }
const LAYER_FADE = { duration: 0.24, ease: EASE_IN_OUT }

const useIsoLayoutEffect =
  typeof window !== 'undefined' ? React.useLayoutEffect : React.useEffect

export function ScrollProgress({
  sections = [],
  containerRef,
  offset = 120,
  label = 'Sections',
  className,
  ...props
}) {
  const layoutId = React.useId()
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll(
    containerRef ? { container: containerRef } : undefined
  )
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  const [activeId, setActiveId] = React.useState(sections[0]?.id)
  const [open, setOpen] = React.useState(false)

  const scrollLock = React.useRef(false)
  const scrollLockTimer = React.useRef(undefined)

  React.useEffect(() => {
    const scroller = containerRef?.current ?? window
    const update = () => {
      if (scrollLock.current) return
      const anchor = (containerRef?.current?.getBoundingClientRect().top ?? 0) + offset
      const active = [...sections].reverse().find(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        return top !== undefined && top <= anchor
      })
      setActiveId(active?.id ?? sections[0]?.id)
    }
    update()
    scroller.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      scroller.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [sections, containerRef, offset])

  const activeLabel = sections.find((s) => s.id === activeId)?.label
  const labelVersion = React.useRef(0)
  const prevLabel = React.useRef(activeLabel)
  if (activeLabel !== prevLabel.current) {
    prevLabel.current = activeLabel
    labelVersion.current += 1
  }

  const collapsedRef = React.useRef(null)
  const openRef = React.useRef(null)
  const labelRef = React.useRef(null)
  const rootRef = React.useRef(null)
  const [collapsedSize, setCollapsedSize] = React.useState()
  const [openSize, setOpenSize] = React.useState()
  const [labelWidth, setLabelWidth] = React.useState()

  useIsoLayoutEffect(() => {
    const measure = () => {
      if (labelRef.current) setLabelWidth(labelRef.current.offsetWidth)
      if (collapsedRef.current) {
        setCollapsedSize({
          width: collapsedRef.current.offsetWidth,
          height: collapsedRef.current.offsetHeight,
        })
      }
      if (openRef.current) {
        setOpenSize({
          width: openRef.current.offsetWidth,
          height: openRef.current.offsetHeight,
        })
      }
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (labelRef.current) ro.observe(labelRef.current)
    if (collapsedRef.current) ro.observe(collapsedRef.current)
    if (openRef.current) ro.observe(openRef.current)
    document.fonts?.ready.then(measure).catch(() => {})
    return () => ro.disconnect()
  }, [sections])

  React.useEffect(() => {
    if (!open) return
    const onPointer = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  React.useEffect(() => () => clearTimeout(scrollLockTimer.current), [])

  const selectSection = (id) => {
    scrollLock.current = true
    clearTimeout(scrollLockTimer.current)
    scrollLockTimer.current = setTimeout(() => {
      scrollLock.current = false
    }, reduceMotion ? 0 : 700)
    setActiveId(id)
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  const size = open ? openSize : collapsedSize
  const radius = open ? 26 : (collapsedSize?.height ?? 32) / 2
  const squircle = '[corner-shape:squircle]'
  const blur = (on) => (reduceMotion ? {} : { filter: on ? 'blur(4px)' : 'blur(0px)' })

  return (
    <div
      ref={rootRef}
      role="navigation"
      aria-label={label}
      data-slot="scroll-progress"
      className={cn('fixed bottom-6 left-1/2 z-50 -translate-x-1/2', className)}
      {...props}
    >
      <div className="pointer-events-none invisible absolute" aria-hidden>
        <div ref={collapsedRef} className="inline-flex items-center gap-2.5 py-2 pl-2.5 pr-4">
          <span className="h-5 w-5" />
          <span ref={labelRef} className="whitespace-nowrap text-sm font-medium leading-none">
            {activeLabel}
          </span>
        </div>
        <div ref={openRef} className="w-max p-1.5">
          {sections.map((s) => (
            <div key={s.id} className="flex items-center gap-3 px-3 py-2 text-sm font-medium leading-none">
              <span className="h-1.5 w-1.5" />
              <span className="whitespace-nowrap">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {size && (
        <motion.div
          data-slot="scroll-progress-surface"
          className={cn(
            'absolute bottom-0 left-1/2 -translate-x-1/2 overflow-hidden border border-border/25 bg-background/80 shadow-lg backdrop-blur-md',
            squircle
          )}
          initial={false}
          animate={{ width: size.width, height: size.height, borderRadius: radius }}
          transition={reduceMotion ? { duration: 0 } : SIZE_SPRING}
        >
          <AnimatePresence initial={false} mode="popLayout">
            {open ? (
              <motion.ul
                key="list"
                className="absolute inset-0 flex flex-col p-1.5"
                initial={{ opacity: 0, ...blur(true) }}
                animate={{ opacity: 1, ...blur(false) }}
                exit={{ opacity: 0, ...blur(true) }}
                transition={LAYER_FADE}
              >
                {sections.map((s, i) => {
                  const isActive = s.id === activeId
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        aria-current={isActive ? 'true' : undefined}
                        onClick={() => selectSection(s.id)}
                        className={cn(
                          'relative flex w-full items-center gap-3 rounded-[14px] px-3 py-2 text-left text-sm font-medium leading-none transition-colors',
                          squircle,
                          isActive ? 'text-foreground' : 'text-foreground/60 hover:text-foreground/85'
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId={`${layoutId}-active`}
                            className={cn('absolute inset-0 rounded-[14px] bg-foreground/10', squircle)}
                            transition={reduceMotion ? { duration: 0 } : SIZE_SPRING}
                          />
                        )}
                        <motion.span
                          className={cn(
                            'relative h-1.5 w-1.5 shrink-0 rounded-full',
                            isActive ? 'bg-marigold' : 'bg-foreground/30'
                          )}
                          initial={reduceMotion ? undefined : { opacity: 0, y: 4, filter: 'blur(3px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          transition={{
                            duration: 0.3,
                            ease: EASE_IN_OUT,
                            delay: reduceMotion ? 0 : 0.04 + i * 0.03,
                          }}
                        />
                        <motion.span
                          className="relative whitespace-nowrap"
                          initial={reduceMotion ? undefined : { opacity: 0, y: 4, filter: 'blur(3px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          transition={{
                            duration: 0.3,
                            ease: EASE_IN_OUT,
                            delay: reduceMotion ? 0 : 0.04 + i * 0.03,
                          }}
                        >
                          {s.label}
                        </motion.span>
                      </button>
                    </li>
                  )
                })}
              </motion.ul>
            ) : (
              <motion.button
                key="pill"
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Show sections"
                aria-expanded={open}
                aria-haspopup="true"
                className="absolute inset-0 flex items-center gap-2.5 py-2 pl-2.5 pr-4"
                initial={{ opacity: 0, ...blur(true) }}
                animate={{ opacity: 1, ...blur(false) }}
                exit={{ opacity: 0, ...blur(true) }}
                transition={LAYER_FADE}
              >
                <span className="shrink-0">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 -rotate-90" aria-hidden>
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      fill="none"
                      strokeWidth="2.5"
                      className="stroke-foreground/15"
                    />
                    <motion.circle
                      cx="12"
                      cy="12"
                      r="10"
                      fill="none"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      className="stroke-marigold"
                      style={{ pathLength: progress }}
                    />
                  </svg>
                </span>
                <span className="relative h-5 shrink-0" style={{ width: labelWidth }}>
                  <AnimatePresence initial={false}>
                    {activeLabel && (
                      <motion.span
                        key={labelVersion.current}
                        className="absolute inset-y-0 left-0 flex items-center whitespace-nowrap text-sm font-medium leading-none text-foreground"
                        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, filter: 'blur(1.5px)' }}
                        animate={{ opacity: 1, filter: 'blur(0px)' }}
                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, filter: 'blur(1.5px)' }}
                        transition={LABEL_CROSSFADE}
                      >
                        {activeLabel}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}

export default ScrollProgress
