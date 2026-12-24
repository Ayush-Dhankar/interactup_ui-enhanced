import { useEffect, useId, useImperativeHandle, useRef, forwardRef } from 'react'
import { cn } from '@/lib/utils'

const SPRING_DRAG = [900, 50]
const SPRING_BACK = [280, 16]
const SPRING_DEPTH = [260, 22]

const DEFAULT_FALLBACK_GRADIENT =
  'radial-gradient(120% 90% at 22% 14%, rgba(34, 211, 238, 0.35) 0%, rgba(29, 78, 216, 0.55) 52%, rgba(15, 23, 42, 0.95) 100%)'

/**
 * Viora UI — SwipeDeck (adapted for InteractUp)
 * Spring-physics gesture-driven card stack with pointer/touch drag, velocity
 * fling, top/bottom grab tilt, scoped keyboard support (ArrowLeft/ArrowRight),
 * reduced-motion damping, offscreen rAF pause, and InteractUp theme tokens.
 */
export const SwipeDeck = forwardRef(function SwipeDeck(
  {
    items = [],
    threshold = 105,
    isHovered,
    autoPlay = false,
    saveLabel = 'Save',
    skipLabel = 'Skip',
    imageFit = 'contain',
    onSave,
    onSkip,
    onTopChange,
    onCardClick,
    className = '',
    ariaLabel = 'Interactive card deck. Drag right to save, drag left to skip, or use Left and Right arrow keys when focused.',
  },
  forwardedRef
) {
  const uid = useId().replace(/:/g, '')
  const scopeClass = `iu-sd-${uid}`

  const wrapRef = useRef(null)
  const deckRef = useRef(null)
  const wasDraggedRef = useRef(false)

  const shouldAnimate =
    isHovered !== undefined ? Boolean(isHovered || autoPlay) : Boolean(autoPlay)
  const shouldAnimateRef = useRef(shouldAnimate)
  shouldAnimateRef.current = shouldAnimate

  const callbacksRef = useRef({ onSave, onSkip, onTopChange, onCardClick, threshold })
  callbacksRef.current = { onSave, onSkip, onTopChange, onCardClick, threshold }

  const actionsRef = useRef(null)

  useImperativeHandle(forwardedRef, () => ({
    swipeRight: () => actionsRef.current?.fling(1, 1600, -30),
    swipeLeft: () => actionsRef.current?.fling(-1, -1600, -30),
    getTopItem: () => actionsRef.current?.getTopItem() ?? null,
  }))

  const itemsKey = items.map((item) => item.id ?? item.name).join('|')

  useEffect(() => {
    const wrap = wrapRef.current
    const deck = deckRef.current
    if (!wrap || !deck || !items.length) return undefined

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const S = (x, k = 400, c = 30) => ({
      x,
      v: 0,
      t: x,
      k,
      c: reduce ? 2 * Math.sqrt(k) : c,
    })
    const tune = (s, k, c) => {
      s.k = k
      s.c = reduce ? 2 * Math.sqrt(k) : c
    }
    const step = (s, dt) => {
      const a = -s.k * (s.x - s.t) - s.c * s.v
      s.v += a * dt
      s.x += s.v * dt
    }
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

    const timers = []
    const after = (sec, fn) => {
      const t = { t: sec, fn }
      timers.push(t)
      wake()
      return t
    }
    const clearTimers = () => {
      timers.length = 0
    }

    deck.innerHTML = ''

    const cards = items.map((it, i) => {
      const el = document.createElement('div')
      el.className = 'sd-card'
      el.setAttribute('role', 'group')
      const badgeText = it.badge ?? it.price ?? ''
      el.setAttribute(
        'aria-label',
        [it.name, it.meta, badgeText].filter(Boolean).join(', ')
      )

      const preview = document.createElement('div')
      preview.className = 'sd-preview'
      preview.style.backgroundImage = it.fallbackGradient || DEFAULT_FALLBACK_GRADIENT

      if (it.coverUrl) {
        const img = document.createElement('img')
        img.src = it.coverUrl
        if (it.srcSet) {
          img.srcset = it.srcSet
          img.sizes = '300px'
        }
        img.alt = it.name
        img.loading = i < 3 ? 'eager' : 'lazy'
        img.decoding = 'async'
        img.draggable = false
        img.className = imageFit === 'cover' ? 'sd-img sd-img-cover' : 'sd-img sd-img-contain'
        img.addEventListener('error', () => {
          img.remove()
        })
        preview.appendChild(img)
      }

      if (it.type === 'video') {
        const pill = document.createElement('span')
        pill.className = 'sd-media-pill'
        pill.textContent = 'Video Reel'
        preview.appendChild(pill)
      }

      const body = document.createElement('div')
      body.className = 'sd-body'

      const titleRow = document.createElement('div')
      titleRow.className = 'sd-title'
      const titleBold = document.createElement('b')
      titleBold.textContent = it.name
      titleRow.appendChild(titleBold)
      if (badgeText) {
        const badgeSpan = document.createElement('span')
        badgeSpan.className = 'sd-badge'
        badgeSpan.textContent = badgeText
        titleRow.appendChild(badgeSpan)
      }

      const metaDiv = document.createElement('div')
      metaDiv.className = 'sd-meta'
      metaDiv.textContent = it.meta ?? it.description ?? ''

      const tagsDiv = document.createElement('div')
      tagsDiv.className = 'sd-tags'
      ;(it.tags ?? []).slice(0, 3).forEach((tag) => {
        const tagSpan = document.createElement('span')
        tagSpan.textContent = tag
        tagsDiv.appendChild(tagSpan)
      })

      body.appendChild(titleRow)
      body.appendChild(metaDiv)
      body.appendChild(tagsDiv)

      const saveStamp = document.createElement('span')
      saveStamp.className = 'sd-stamp sd-save'
      saveStamp.textContent = saveLabel

      const skipStamp = document.createElement('span')
      skipStamp.className = 'sd-stamp sd-skip'
      skipStamp.textContent = skipLabel

      el.appendChild(preview)
      el.appendChild(body)
      el.appendChild(saveStamp)
      el.appendChild(skipStamp)
      deck.appendChild(el)

      return {
        item: it,
        el,
        save: saveStamp,
        skip: skipStamp,
        x: S(0, ...SPRING_DRAG),
        y: S(0, ...SPRING_DRAG),
        d: S(i, ...SPRING_DEPTH),
        grabSign: 1,
        flying: false,
      }
    })

    let order = [...cards]
    callbacksRef.current.onTopChange?.(order[0]?.item ?? null)

    let drag = null
    let inView = true
    let rafId = 0
    let last = performance.now()
    let clock = 0
    let userUntil = 0
    let autoTurn = 0

    const getScale = () => {
      const r = deck.getBoundingClientRect()
      const s = deck.offsetWidth ? r.width / deck.offsetWidth : 1
      return s || 1
    }

    const isSettled = () => {
      if (drag || timers.length > 0 || shouldAnimateRef.current) return false
      return cards.every(
        (c) =>
          !c.flying &&
          Math.abs(c.x.x - c.x.t) < 0.08 &&
          Math.abs(c.x.v) < 0.08 &&
          Math.abs(c.y.x - c.y.t) < 0.08 &&
          Math.abs(c.y.v) < 0.08 &&
          Math.abs(c.d.x - c.d.t) < 0.004 &&
          Math.abs(c.d.v) < 0.004
      )
    }

    const render = () => {
      const top = order[0]
      const th = callbacksRef.current.threshold
      const p =
        top && !top.flying ? clamp(Math.abs(top.x.x) / (th * 1.6), 0, 1) : 0
      const dark = document.documentElement.dataset.theme === 'dark'
      const dimStep = dark ? 0.16 : 0.05

      cards.forEach((c) => {
        const isTop = c === top
        c.el.classList.toggle('is-top', isTop)
        const depth = Math.max(0, c.d.x - (isTop || c.flying ? 0 : p))
        const s = 1 - Math.min(depth, 3) * 0.055
        const y = Math.min(depth, 3) * 14
        const rot = c.x.x * 0.06 * c.grabSign
        c.el.style.transform = `translate3d(${c.x.x}px,${c.y.x + y}px,0) rotate(${rot}deg) scale(${s})`
        c.el.style.opacity = String(clamp(3.6 - depth, 0, 1))
        c.el.style.filter =
          depth > 0.01 ? `brightness(${1 - Math.min(depth, 3) * dimStep})` : ''
        c.el.style.zIndex = String(c.flying ? 50 : 40 - Math.round(c.d.t))
        c.save.style.opacity = String(
          isTop || c.flying ? clamp(c.x.x / th, 0, 1) : 0
        )
        c.skip.style.opacity = String(
          isTop || c.flying ? clamp(-c.x.x / th, 0, 1) : 0
        )
      })
    }

    const frame = (dt) => {
      clock += dt
      order.forEach((c, i) => {
        c.d.t = i
      })
      cards.forEach((c) => {
        step(c.x, dt)
        step(c.y, dt)
        step(c.d, dt)
      })
    }

    const loop = (now) => {
      rafId = 0
      const dt = Math.min((now - last) / 1000, 1 / 30)
      last = now
      for (let i = timers.length - 1; i >= 0; i--) {
        if ((timers[i].t -= dt) <= 0) {
          const item = timers.splice(i, 1)[0]
          item.fn()
        }
      }
      const sub = 4
      for (let k = 0; k < sub; k++) frame(dt / sub)
      render()
      if (inView && !isSettled()) {
        rafId = requestAnimationFrame(loop)
      }
    }

    const wake = () => {
      if (!rafId && inView) {
        last = performance.now()
        rafId = requestAnimationFrame(loop)
      }
    }

    const fling = (dir, vx = 0, vy = 0) => {
      const c = order[0]
      if (!c || c.flying) return
      const th = callbacksRef.current.threshold
      const p = clamp(Math.abs(c.x.x) / (th * 1.6), 0, 1)
      order.forEach((o) => {
        if (o !== c) o.d.x = Math.max(0, o.d.x - p)
      })
      c.flying = true
      tune(c.x, reduce ? 240 : 70, reduce ? 32 : 17)
      tune(c.y, reduce ? 240 : 70, reduce ? 32 : 17)
      c.x.v = dir * Math.max(Math.abs(vx), 1450)
      c.x.t =
        dir * Math.max(window.innerWidth / 2 + 340, Math.abs(c.x.x) + 420)
      c.y.t = c.y.x + clamp(vy * 0.2, -100, 100)

      if (dir > 0) callbacksRef.current.onSave?.(c.item)
      else callbacksRef.current.onSkip?.(c.item)

      order = [...order.slice(1), c]
      callbacksRef.current.onTopChange?.(order[0]?.item ?? null)

      after(reduce ? 0.16 : 0.42, () => {
        c.flying = false
        tune(c.x, ...SPRING_DRAG)
        tune(c.y, ...SPRING_DRAG)
        c.x.x = c.x.t = c.x.v = 0
        c.y.x = c.y.t = c.y.v = 0
        c.d.x = order.length + 0.5
        wake()
      })
      wake()
    }

    const previewSwipe = (dir) => {
      const c = order[0]
      if (!c || c.flying || drag) return
      c.grabSign = 1
      tune(c.x, 220, 22)
      tune(c.y, 220, 22)
      c.x.t = dir * 92
      c.y.t = -14
      wake()
      after(0.28, () => {
        if (!shouldAnimateRef.current || drag || c !== order[0] || c.flying) return
        fling(dir, dir * 1550, -40)
      })
    }

    const scheduleAutoSwipe = (delay = 1.4) => {
      after(delay, () => {
        if (shouldAnimateRef.current && clock >= userUntil && !drag) {
          previewSwipe(autoTurn++ % 2 === 0 ? 1 : -1)
        }
        if (shouldAnimateRef.current) scheduleAutoSwipe(1.4)
      })
    }

    actionsRef.current = {
      fling,
      getTopItem: () => order[0]?.item ?? null,
      startHoverSwipe: () => {
        clearTimers()
        if (reduce) return
        if (!drag && clock >= userUntil) {
          after(0.18, () => {
            if (shouldAnimateRef.current && !drag) {
              previewSwipe(autoTurn++ % 2 === 0 ? 1 : -1)
            }
            if (shouldAnimateRef.current) scheduleAutoSwipe(1.4)
          })
        } else {
          scheduleAutoSwipe(1.4)
        }
        wake()
      },
      stopHoverSwipe: () => {
        clearTimers()
        if (!drag) {
          const top = order[0]
          if (top && !top.flying) {
            tune(top.x, ...SPRING_BACK)
            tune(top.y, ...SPRING_BACK)
            top.x.t = 0
            top.y.t = 0
            wake()
          }
        }
      },
    }

    if (shouldAnimateRef.current && !reduce) {
      scheduleAutoSwipe(0.35)
    }

    const onDown = (e) => {
      const c = order[0]
      if (e.currentTarget !== c.el || c.flying) return
      userUntil = clock + 4
      const r = c.el.getBoundingClientRect()
      const scale = getScale()
      const cx = e.clientX / scale
      const cy = e.clientY / scale
      drag = {
        c,
        id: e.pointerId,
        x0: cx - c.x.x,
        y0: cy - c.y.x,
        lx: cx,
        ly: cy,
        lt: performance.now(),
        vx: 0,
        vy: 0,
        moved: false,
        sx: e.clientX,
        sy: e.clientY,
      }
      wasDraggedRef.current = false
      c.grabSign = e.clientY < r.top + r.height / 2 ? 1 : -1
      tune(c.x, ...SPRING_DRAG)
      tune(c.y, ...SPRING_DRAG)
      c.el.classList.add('is-dragging')
      try {
        c.el.setPointerCapture(e.pointerId)
      } catch {
        // Ignore browsers that reject capture for synthetic pointers.
      }
      wake()
    }

    const onMove = (e) => {
      if (!drag || e.pointerId !== drag.id) return
      if (
        !drag.moved &&
        (Math.abs(e.clientX - drag.sx) > 5 || Math.abs(e.clientY - drag.sy) > 5)
      ) {
        drag.moved = true
        wasDraggedRef.current = true
      }
      const scale = getScale()
      const cx = e.clientX / scale
      const cy = e.clientY / scale
      const now = performance.now()
      const dt = Math.max(1, now - drag.lt) / 1000
      drag.vx = drag.vx * 0.5 + ((cx - drag.lx) / dt) * 0.5
      drag.vy = drag.vy * 0.5 + ((cy - drag.ly) / dt) * 0.5
      drag.lx = cx
      drag.ly = cy
      drag.lt = now
      drag.c.x.t = cx - drag.x0
      drag.c.y.t = (cy - drag.y0) * 0.55
      wake()
    }

    const onUp = (e) => {
      if (!drag || e.pointerId !== drag.id) return
      const { c, vx, vy, moved } = drag
      drag = null
      c.el.classList.remove('is-dragging')
      if (!moved && e.type === 'pointerup') {
        callbacksRef.current.onCardClick?.(c.item)
      }
      const x = c.x.t
      const th = callbacksRef.current.threshold
      const dir =
        Math.abs(x) > th
          ? Math.sign(x)
          : Math.abs(vx) > 680 && Math.sign(vx) === Math.sign(x || vx)
            ? Math.sign(vx)
            : 0
      if (dir) fling(dir, vx, vy)
      else {
        tune(c.x, ...SPRING_BACK)
        tune(c.y, ...SPRING_BACK)
        c.x.t = 0
        c.y.t = 0
        wake()
      }
    }

    cards.forEach((c) => {
      c.el.addEventListener('pointerdown', onDown)
      c.el.addEventListener('pointermove', onMove)
      c.el.addEventListener('pointerup', onUp)
      c.el.addEventListener('pointercancel', onUp)
    })

    const onKeyDown = (e) => {
      if (!wrap.contains(document.activeElement)) return
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        fling(-1)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        fling(1)
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        callbacksRef.current.onCardClick?.(order[0]?.item)
      }
    }
    wrap.addEventListener('keydown', onKeyDown)

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView) wake()
        else if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { threshold: 0.05 }
    )
    io.observe(wrap)

    // Re-render card dimming when theme toggles between light and dark.
    const mo = new MutationObserver(() => render())
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    render()
    wake()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      clearTimers()
      actionsRef.current = null
      io.disconnect()
      mo.disconnect()
      wrap.removeEventListener('keydown', onKeyDown)
      cards.forEach((c) => {
        c.el.removeEventListener('pointerdown', onDown)
        c.el.removeEventListener('pointermove', onMove)
        c.el.removeEventListener('pointerup', onUp)
        c.el.removeEventListener('pointercancel', onUp)
      })
    }
  }, [imageFit, itemsKey, saveLabel, skipLabel]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (isHovered === undefined) return
    if (shouldAnimate) {
      actionsRef.current?.startHoverSwipe()
    } else {
      actionsRef.current?.stopHoverSwipe()
    }
  }, [shouldAnimate, isHovered])

  return (
    <div
      ref={wrapRef}
      tabIndex={0}
      role="region"
      aria-label={ariaLabel}
      onClick={(e) => {
        if (wasDraggedRef.current) {
          e.stopPropagation()
          wasDraggedRef.current = false
        }
      }}
      className={cn(
        scopeClass,
        'relative flex min-h-[360px] w-full items-center justify-center rounded-3xl select-none outline-none focus-visible:ring-2 focus-visible:ring-[var(--iu-primary)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--iu-bg)]',
        className
      )}
    >
      <style>{`
        .${scopeClass} .sd-deck-wrap {
          transform: translateY(-10px);
        }
        .${scopeClass} .sd-deck {
          position: relative;
          width: min(312px, calc(100vw - 56px));
          height: 356px;
        }
        .${scopeClass} .sd-card {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          background: var(--iu-surface);
          border: 1px solid var(--iu-border-subtle);
          border-radius: 28px;
          padding: 12px;
          box-sizing: border-box;
          box-shadow: var(--iu-card-shadow);
          touch-action: none;
          cursor: grab;
          will-change: transform;
          user-select: none;
          -webkit-user-select: none;
          text-align: left;
        }
        .${scopeClass} .sd-card.is-dragging {
          cursor: grabbing;
        }
        .${scopeClass} .sd-preview {
          height: 196px;
          border-radius: 18px;
          overflow: hidden;
          position: relative;
          background-color: var(--iu-surface-2);
          background-position: center;
          background-size: cover;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .${scopeClass} .sd-img {
          width: 100%;
          height: 100%;
          pointer-events: none;
          user-select: none;
        }
        .${scopeClass} .sd-img-cover {
          object-fit: cover;
        }
        .${scopeClass} .sd-img-contain {
          object-fit: contain;
          padding: 6px;
        }
        .${scopeClass} .sd-media-pill {
          position: absolute;
          bottom: 10px;
          left: 10px;
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 4px 9px;
          border-radius: 999px;
          background: rgba(9, 9, 11, 0.78);
          color: #FFFFFF;
          backdrop-filter: blur(8px);
        }
        .${scopeClass} .sd-body {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 14px 6px 2px;
          min-height: 0;
        }
        .${scopeClass} .sd-title {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
          color: var(--iu-ink);
        }
        .${scopeClass} .sd-title b {
          font-family: var(--font-display);
          font-size: 16.5px;
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.02em;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .${scopeClass} .sd-badge {
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--iu-primary);
          background: var(--iu-primary-soft);
          border-radius: 999px;
          padding: 4px 8px;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .${scopeClass} .sd-meta {
          font-family: var(--font-sans);
          font-size: 12.5px;
          line-height: 1.45;
          color: var(--iu-muted);
          margin-top: 6px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .${scopeClass} .sd-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: auto;
          padding-top: 10px;
        }
        .${scopeClass} .sd-tags span {
          font-family: var(--font-mono);
          font-size: 10.5px;
          font-weight: 500;
          color: var(--iu-ink);
          opacity: 0.8;
          background: var(--iu-surface-2);
          border: 1px solid var(--iu-border-subtle);
          border-radius: 999px;
          padding: 4px 9px;
          line-height: 1;
        }
        .${scopeClass} .sd-stamp {
          position: absolute;
          top: 22px;
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 6px 12px;
          border-radius: 999px;
          opacity: 0;
          pointer-events: none;
          line-height: 1;
          box-shadow: 0 10px 24px -10px rgba(0, 0, 0, 0.45);
        }
        .${scopeClass} .sd-stamp.sd-save {
          left: 22px;
          background: var(--iu-primary);
          color: var(--iu-primary-fg);
          transform: rotate(-10deg);
        }
        .${scopeClass} .sd-stamp.sd-skip {
          right: 22px;
          background: var(--iu-ink);
          color: var(--iu-bg);
          transform: rotate(10deg);
        }
      `}</style>

      <div className="sd-deck-wrap">
        <div ref={deckRef} className="sd-deck" aria-live="polite" />
      </div>
    </div>
  )
})

export default SwipeDeck
