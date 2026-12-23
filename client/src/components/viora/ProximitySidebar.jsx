import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { cn } from '@/lib/utils'

const RADIUS = 42
const MAX_DASH_WIDTH = 84
const TRACK_WIDTH = 38
const SCROLL_IDLE_RESET_DELAY = 120

const DASH_PRESETS = {
  title: {
    base: 32,
    bump: 52,
    thickness: 2.5,
    color: 'var(--iu-ink)',
    idleOpacity: 0.72,
  },
  subtitle: {
    base: 26,
    bump: 44,
    thickness: 2,
    color: 'var(--iu-ink)',
    idleOpacity: 0.56,
  },
  section: {
    base: 20,
    bump: 38,
    thickness: 2,
    color: 'var(--iu-muted)',
    idleOpacity: 0.52,
  },
  body: {
    base: 14,
    bump: 30,
    thickness: 1.75,
    color: 'var(--iu-muted)',
    idleOpacity: 0.45,
  },
}

const getSectionElement = (id) =>
  typeof document === 'undefined' ? null : document.getElementById(id)

const getSectionKind = (section) => {
  if (section.kind) return section.kind
  if (section.level === 1) return 'title'
  if (section.level === 2) return 'subtitle'
  if (section.level === 3) return 'section'
  return 'body'
}

const getElementSectionKind = (id) => {
  const heading = getSectionElement(id)?.querySelector('h1, h2, h3, h4, h5, h6')
  const tagName = heading?.tagName.toLowerCase()
  if (tagName === 'h1') return 'title'
  if (tagName === 'h2') return 'subtitle'
  if (tagName === 'h3') return 'section'
  if (tagName) return 'body'
  return undefined
}

const getScrollParent = (element) => {
  let parent = element.parentElement
  while (parent) {
    const { overflowY } = window.getComputedStyle(parent)
    if (/(auto|scroll|overlay)/.test(overflowY)) return parent
    parent = parent.parentElement
  }
  return window
}

function Dash({
  active,
  mouseY,
  onSelect,
  registerDash,
  section,
  sectionKind,
  side,
  reduceMotion,
}) {
  const ref = useRef(null)
  const [hovered, setHovered] = useState(false)
  const preset = DASH_PRESETS[sectionKind] ?? DASH_PRESETS.body
  const baseWidth = active ? Math.min(TRACK_WIDTH, preset.base + 8) : preset.base
  const expandedWidth = Math.min(MAX_DASH_WIDTH, preset.base + preset.bump)

  useEffect(() => {
    registerDash(section.id, ref.current)
    return () => registerDash(section.id, null)
  }, [registerDash, section.id])

  const distance = useTransform(mouseY, (y) => {
    if (!Number.isFinite(y)) return RADIUS * 2
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return RADIUS * 2
    return y - (rect.top + rect.height / 2)
  })

  const targetScaleX = useTransform(
    distance,
    [-RADIUS, 0, RADIUS],
    [baseWidth / MAX_DASH_WIDTH, expandedWidth / MAX_DASH_WIDTH, baseWidth / MAX_DASH_WIDTH],
    { clamp: true }
  )

  const scaleX = useSpring(
    targetScaleX,
    reduceMotion
      ? { stiffness: 900, damping: 90, mass: 0.2 }
      : { stiffness: 320, damping: 32, mass: 0.68 }
  )

  return (
    <button
      ref={ref}
      type="button"
      aria-current={active ? 'location' : undefined}
      aria-label={`Go to ${section.label}`}
      onClick={() => onSelect(section.id)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={cn(
        'group pointer-events-auto relative flex h-[16px] items-center overflow-visible border-0 bg-transparent p-0 outline-none cursor-pointer',
        side === 'right' ? 'justify-end' : 'justify-start'
      )}
      style={{ width: TRACK_WIDTH }}
    >
      {/* Floating section label on hover/focus (clears expanded dash cleanly) */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[var(--iu-border)] bg-[var(--iu-surface)] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--iu-ink)] shadow-md transition-all duration-200',
          side === 'right' ? 'right-[94px]' : 'left-[94px]',
          hovered
            ? 'translate-x-0 opacity-100'
            : side === 'right'
              ? 'translate-x-1 opacity-0'
              : '-translate-x-1 opacity-0'
        )}
      >
        {section.label}
      </span>

      <motion.span
        className="absolute block rounded-full transition-[background-color,opacity,box-shadow] duration-200 ease-out group-focus-visible:ring-2 group-focus-visible:ring-[var(--iu-primary)] group-focus-visible:ring-offset-2"
        style={{
          [side === 'right' ? 'right' : 'left']: 0,
          height: active ? 3 : preset.thickness,
          width: MAX_DASH_WIDTH,
          scaleX,
          transformOrigin: side === 'left' ? 'left center' : 'right center',
          backgroundColor: active || hovered ? 'var(--iu-primary)' : preset.color,
          opacity: active || hovered ? 1 : preset.idleOpacity,
          boxShadow: active ? '0 0 10px var(--iu-spot)' : 'none',
        }}
      />
    </button>
  )
}

/**
 * Viora UI — ProximitySidebar (adapted for InteractUp)
 * Subtle scroll-position minimap with pointer-proximity expanding dashes.
 * Integrates with Lenis smooth scroll when active and respects reduced motion.
 */
export function ProximitySidebar({
  activeOffset = 0.38,
  className = '',
  side = 'right',
  sections = [],
  autoPlay = false,
  updateHash = false,
  onSelectSection,
  containerRef: externalContainerRef,
}) {
  const mouseY = useMotionValue(Infinity)
  const shouldReduceMotion = useReducedMotion()
  const dashRefs = useRef(new Map())
  const pointerInside = useRef(false)
  const resetTimer = useRef(null)
  const [activeId, setActiveId] = useState(sections[0]?.id)
  const [detectedKinds, setDetectedKinds] = useState({})

  const sectionIds = useMemo(
    () => sections.map((section) => section.id).join('|'),
    [sections]
  )

  const internalContainerRef = useRef(null)
  const containerRef = externalContainerRef || internalContainerRef

  useEffect(() => {
    if (!autoPlay || shouldReduceMotion) {
      mouseY.set(Infinity)
      return undefined
    }
    const duration = 2200
    const start = Date.now()
    let frame = 0
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = (Math.sin((elapsed / duration) * Math.PI * 2) + 1) / 2
      const rect = containerRef.current?.getBoundingClientRect()
      if (rect) {
        mouseY.set(rect.top + progress * (rect.bottom - rect.top))
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [autoPlay, containerRef, mouseY, shouldReduceMotion])

  const registerDash = useCallback((id, node) => {
    if (node) {
      dashRefs.current.set(id, node)
    } else {
      dashRefs.current.delete(id)
    }
  }, [])

  const clearPendingReset = useCallback(() => {
    if (resetTimer.current === null) return
    window.clearTimeout(resetTimer.current)
    resetTimer.current = null
  }, [])

  const setMouseToDash = useCallback(
    (id) => {
      if (!id) {
        mouseY.set(Infinity)
        return
      }
      const node = dashRefs.current.get(id)
      if (!node) return
      const rect = node.getBoundingClientRect()
      mouseY.set(rect.top + rect.height / 2)
    },
    [mouseY]
  )

  const pulseDash = useCallback(
    (id) => {
      setMouseToDash(id)
      clearPendingReset()
      if (!id || pointerInside.current || shouldReduceMotion) return
      resetTimer.current = window.setTimeout(() => {
        mouseY.set(Infinity)
        resetTimer.current = null
      }, SCROLL_IDLE_RESET_DELAY)
    },
    [clearPendingReset, mouseY, setMouseToDash, shouldReduceMotion]
  )

  const selectSection = useCallback(
    (id) => {
      const element = getSectionElement(id)
      if (!element) return

      const lenis = window.__interactupLenis
      if (lenis && typeof lenis.scrollTo === 'function' && !shouldReduceMotion) {
        lenis.scrollTo(element, { offset: -64, duration: 0.95 })
      } else {
        element.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
          block: 'start',
        })
      }

      if (updateHash) {
        window.history.replaceState(null, '', `#${id}`)
      }
      setActiveId(id)
      pulseDash(id)
      onSelectSection?.(id)
    },
    [onSelectSection, pulseDash, shouldReduceMotion, updateHash]
  )

  useEffect(() => () => clearPendingReset(), [clearPendingReset])

  useEffect(() => {
    const kinds = sections.reduce((nextKinds, section) => {
      nextKinds[section.id] =
        section.kind || section.level
          ? getSectionKind(section)
          : getElementSectionKind(section.id) ?? getSectionKind(section)
      return nextKinds
    }, {})
    setDetectedKinds((prev) =>
      JSON.stringify(prev) === JSON.stringify(kinds) ? prev : kinds
    )
  }, [sectionIds, sections])

  useEffect(() => {
    if (!sections.length) return undefined
    let frame = 0
    const updateActiveSection = () => {
      frame = 0
      const anchorY = window.innerHeight * activeOffset
      let nextActiveId = sections[0]?.id
      let shortestDistance = Number.POSITIVE_INFINITY

      for (const section of sections) {
        const element = getSectionElement(section.id)
        if (!element) continue
        const rect = element.getBoundingClientRect()
        const containsAnchor = rect.top <= anchorY && rect.bottom >= anchorY
        const distance = containsAnchor
          ? 0
          : Math.min(Math.abs(rect.top - anchorY), Math.abs(rect.bottom - anchorY))
        if (distance < shortestDistance) {
          shortestDistance = distance
          nextActiveId = section.id
        }
      }
      setActiveId((prev) => {
        if (prev !== nextActiveId && !pointerInside.current) {
          pulseDash(nextActiveId)
        }
        return nextActiveId
      })
    }

    const scheduleUpdate = () => {
      if (frame) return
      frame = window.requestAnimationFrame(updateActiveSection)
    }

    const scrollParents = new Set([window])
    for (const section of sections) {
      const element = getSectionElement(section.id)
      if (element) scrollParents.add(getScrollParent(element))
    }

    updateActiveSection()
    for (const parent of scrollParents) {
      parent.addEventListener('scroll', scheduleUpdate, { passive: true })
    }
    window.addEventListener('resize', scheduleUpdate)

    // Re-sync once lazy-loaded route sections finish mounting into the DOM.
    const missingIds = sections.some((s) => !getSectionElement(s.id))
    let mo = null
    if (missingIds && typeof MutationObserver !== 'undefined') {
      const root = document.getElementById('main-content') || document.body
      mo = new MutationObserver(() => {
        if (sections.every((s) => Boolean(getSectionElement(s.id)))) {
          mo?.disconnect()
          mo = null
        }
        scheduleUpdate()
      })
      mo.observe(root, { childList: true, subtree: true })
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      mo?.disconnect()
      for (const parent of scrollParents) {
        parent.removeEventListener('scroll', scheduleUpdate)
      }
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [activeOffset, pulseDash, sectionIds, sections])

  if (!sections.length) return null

  return (
    <nav
      ref={containerRef}
      aria-label="Page section navigation"
      data-slot="proximity-sidebar"
      className={cn(
        'pointer-events-none flex min-h-0 items-center',
        side === 'left' ? 'justify-start' : 'justify-end',
        className
      )}
    >
      <div
        className={cn(
          'pointer-events-auto flex flex-col gap-1.5 overflow-visible rounded-2xl border border-[var(--iu-border)] bg-[var(--iu-glass-strong)] px-2 py-2.5 shadow-[var(--iu-card-shadow)] backdrop-blur-md transition-colors duration-200 hover:border-[var(--iu-primary)]/45',
          side === 'right' ? 'items-end' : 'items-start'
        )}
        onPointerMove={(event) => {
          clearPendingReset()
          pointerInside.current = true
          mouseY.set(event.clientY)
        }}
        onPointerLeave={() => {
          pointerInside.current = false
          mouseY.set(Infinity)
        }}
      >
        {sections.map((section) => (
          <Dash
            key={section.id}
            active={section.id === activeId}
            mouseY={mouseY}
            onSelect={selectSection}
            registerDash={registerDash}
            section={section}
            sectionKind={detectedKinds[section.id] ?? getSectionKind(section)}
            side={side}
            reduceMotion={shouldReduceMotion}
          />
        ))}
      </div>
    </nav>
  )
}

export default ProximitySidebar
