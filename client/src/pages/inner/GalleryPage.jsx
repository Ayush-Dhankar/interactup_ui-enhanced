import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Images,
  Play,
  X,
} from 'lucide-react'
import { GALLERY_FILTERS, GALLERY_ITEMS } from '@/data/innerPagesData'
import { ORVELLE_EASE } from '@/components/ui/Reveal'
import { BlurText } from '@/components/viora/BlurText'
import { SwipeDeck } from '@/components/viora/SwipeDeck'
import { useSavedExperiences } from '@/hooks/useSavedExperiences'
import thumbnails from '@/data/galleryThumbnails.json'
import './gallery.css'
import { cn } from '@/lib/utils'

function GalleryNetwork() {
  const routes = 'M-20 296 Q215 402 390 192 T815 169 T1220 100 M-20 553 Q160 232 390 192 M815 169 Q1050 94 1220 428'
  return (
    <svg className="gallery-network" viewBox="0 0 1200 760" fill="none" aria-hidden="true">
      <path d={routes} stroke="currentColor" opacity=".26" />
      <path d={routes} stroke="var(--iu-secondary)" strokeWidth="2" strokeDasharray="52 480" />
      <path d="M0 665 Q178 154 710 67 T1250 355 M680 0 Q1160 212 1210 640" stroke="currentColor" opacity=".18" />
      {[[390,192], [815,169], [1100,149], [107,325]].map(([x,y]) => (
        <g key={x} fill="currentColor">
          <circle cx={x} cy={y} r="12" opacity=".14" />
          <circle cx={x} cy={y} r="4" />
        </g>
      ))}
    </svg>
  )
}

const GalleryCard = forwardRef(function GalleryCard({ item, onOpen, reduce, active }, ref) {
  const [imgError, setImgError] = useState(false)

  return (
    <motion.button
      ref={ref}
      data-active={active}
      type="button"
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: reduce ? 0 : 0.24, ease: ORVELLE_EASE }}
      onClick={(event) => onOpen(item, event.currentTarget)}
      className="campus-card group flex flex-col overflow-hidden rounded-3xl text-left cursor-pointer"
    >
      {/* Media frame — object-contain keeps full event posters legible & uncropped */}
      <div className="relative aspect-[4/4.4] w-full overflow-hidden bg-[var(--iu-surface-2)]/80 p-2.5">
        {item.type === 'image' && !imgError ? (
          <img
            srcSet={thumbnails[item.src]}
            sizes="auto, (min-width: 1280px) 372px, (min-width: 1024px) calc((100vw - 170px) / 3), (min-width: 640px) calc(50vw - 64px), calc(100vw - 62px)"
            src={item.src}
            alt={item.title}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full rounded-xl object-contain"
          />
        ) : item.type === 'video' ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1D4ED8]/75 px-4 text-center text-white">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-white/15 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
              <Play size={22} className="ml-0.5 fill-white text-white" aria-hidden />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
              Stream Reel · interactup.in
            </span>
          </div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-xl px-4 text-center text-[var(--iu-muted)]">
            <Images size={24} aria-hidden />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
              Image Unavailable
            </span>
          </div>
        )}

        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-slate-950/70 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">
          {item.tag}
        </span>
      </div>

      {/* Caption body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h2 className="font-display text-lg font-bold leading-snug text-[var(--iu-ink)] transition-colors group-hover:text-[var(--iu-primary)]">
            {item.title}
          </h2>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--iu-muted)]">
            {item.desc}
          </p>
        </div>

        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--iu-secondary-text)]">
          {item.type === 'video' ? 'Click to play clip →' : 'View full photo →'}
        </p>
      </div>
    </motion.button>
  )
})

export function GalleryPage() {
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState(GALLERY_FILTERS[0])
  const [activeId, setActiveId] = useState(null)
  const [spotlightItem, setSpotlightItem] = useState(null)
  const [deckToast, setDeckToast] = useState(null)
  const deckRef = useRef(null)
  const toastTimer = useRef(null)
  const { savedIds, saveId } = useSavedExperiences()
  const opener = useRef(null)
  const dialog = useRef(null)

  useEffect(() => () => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
  }, [])

  const showDeckToast = (msg) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    setDeckToast(msg)
    toastTimer.current = window.setTimeout(() => {
      setDeckToast(null)
      toastTimer.current = null
    }, 2000)
  }

  // Keep the page inert through the exit animation. Switching media keeps
  // the same dialog and must not replace the original return target.
  const mountViewer = useCallback((node) => {
    if (node) {
      dialog.current = node
      node.showModal()
      node.querySelector('button').focus({ preventScroll: true })
    } else {
      dialog.current?.close()
      dialog.current = null
      opener.current?.focus({ preventScroll: true })
    }
  }, [])

  const filteredItems = useMemo(
    () =>
      filter === 'All Archive'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.tag === filter),
    [filter]
  )

  const activeIndex = activeId
    ? filteredItems.findIndex((item) => item.id === activeId)
    : -1
  const activeItem = activeIndex >= 0 ? filteredItems[activeIndex] : null

  useEffect(() => {
    if (!activeItem) return undefined
    // Changing from a video can remove the focused media or source link.
    if (!dialog.current?.contains(document.activeElement)) {
      dialog.current?.querySelector('button').focus({ preventScroll: true })
    }
    const onKey = (e) => {
      if (e.key === 'ArrowRight' && filteredItems.length > 1) {
        const next = (activeIndex + 1) % filteredItems.length
        setActiveId(filteredItems[next].id)
      }
      if (e.key === 'ArrowLeft' && filteredItems.length > 1) {
        const prev = (activeIndex - 1 + filteredItems.length) % filteredItems.length
        setActiveId(filteredItems[prev].id)
      }
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [activeIndex, activeItem, filteredItems])

  const imageCount = GALLERY_ITEMS.filter((i) => i.type === 'image').length
  const videoCount = GALLERY_ITEMS.filter((i) => i.type === 'video').length

  const deckItems = useMemo(
    () =>
      filteredItems
        .filter((item) => item.type === 'image')
        .slice(0, 8)
        .map((item) => ({
          id: item.id,
          name: item.title,
          badge: item.tag,
          meta: item.desc,
          tags: [item.tag, 'Photo Archive'],
          coverUrl: item.src,
          srcSet: thumbnails[item.src],
          fallbackGradient:
            'radial-gradient(120% 90% at 22% 14%, rgba(34, 211, 238, 0.3) 0%, rgba(29, 78, 216, 0.55) 55%, rgba(8, 14, 33, 0.94) 100%)',
        })),
    [filteredItems]
  )

  const openFromDeck = (card) => {
    if (!card) return
    const target = filteredItems.find((i) => i.id === card.id)
    if (target) {
      opener.current = document.activeElement
      setActiveId(target.id)
    }
  }

  return (
    <section
      id="view-gallery"
      className="min-h-[100svh] bg-[var(--iu-bg)] pb-20 pt-24 sm:pt-28"
    >
      <GalleryNetwork />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Archive Header + Interactive Spotlight SwipeDeck */}
        <motion.div
          id="gallery-header"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: ORVELLE_EASE }}
          className="scroll-mt-24 grid items-center gap-8 border-b border-[var(--iu-border-subtle)] pb-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--iu-primary)]">
                <Images size={13} aria-hidden />
                Community Live Archive
              </p>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--iu-muted)]">
                {imageCount} authentic photos · {videoCount} video reels
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--iu-ink)] sm:text-5xl">
              <BlurText as="span" text="The Live" immediate delay={45} stepDuration={0.3} />{' '}
              <BlurText
                as="span"
                text="Experience Gallery"
                immediate
                delay={65}
                stepDuration={0.32}
                segmentClassName="gradient-word"
              />
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--iu-muted)] sm:text-base">
              Real-life glimpses of our masterclasses, mock presses, debate battles, and offline
              networking chapters — sourced directly from InteractUp&apos;s official archive.
            </p>

            {/* All 5 verified filter tabs with smooth layoutId indicator */}
            <div
              role="tablist"
              aria-label="Gallery categories"
              className="flex flex-wrap gap-1.5 pt-3"
            >
              {GALLERY_FILTERS.map((label) => {
                const active = filter === label
                const count =
                  label === 'All Archive'
                    ? GALLERY_ITEMS.length
                    : GALLERY_ITEMS.filter((i) => i.tag === label).length
                return (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setFilter(label)
                      setActiveId(null)
                    }}
                    className={cn(
                      'relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm',
                      active
                        ? 'text-[var(--iu-primary-fg)]'
                        : 'border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] text-[var(--iu-muted)] hover:text-[var(--iu-ink)]'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        aria-hidden="true"
                        transition={reduce ? { duration: 0 } : { duration: 0.24, ease: ORVELLE_EASE }}
                        className="absolute inset-0 rounded-full bg-[var(--iu-primary)]"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                    <span
                      className={cn(
                        'relative z-10 font-mono text-[10px]',
                        active ? 'text-[var(--iu-primary-fg)]/80' : 'text-[var(--iu-muted)]'
                      )}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Interactive Gallery Spotlight Deck (hidden when filtering to video-only reels) */}
          {deckItems.length > 0 && (
            <div className="flex flex-col items-center">
              <SwipeDeck
                ref={deckRef}
                items={deckItems}
                saveLabel="Save"
                skipLabel="Next"
                imageFit="contain"
                onSave={(item) => {
                  saveId(item.id)
                  showDeckToast(`Saved · ${item.name}`)
                }}
                onSkip={(item) => showDeckToast(`Next highlight after ${item.badge}`)}
                onTopChange={setSpotlightItem}
                onCardClick={openFromDeck}
                className="min-h-[380px]"
                ariaLabel="Gallery photo spotlight deck. Drag right to save, left to skip, or press Enter to open in lightbox."
              />

              <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => deckRef.current?.swipeLeft()}
                  className="rounded-full border border-[var(--iu-border)] bg-[var(--iu-surface)] px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--iu-muted)] transition-colors hover:border-[var(--iu-primary)] hover:text-[var(--iu-ink)] cursor-pointer"
                >
                  Skip
                </button>
                <button
                  type="button"
                  onClick={() => deckRef.current?.swipeRight()}
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--iu-primary)] px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95 cursor-pointer"
                >
                  {spotlightItem && savedIds.includes(spotlightItem.id) ? (
                    <BookmarkCheck size={12} aria-hidden />
                  ) : (
                    <Bookmark size={12} aria-hidden />
                  )}
                  <span>{spotlightItem && savedIds.includes(spotlightItem.id) ? 'Saved' : 'Save'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => openFromDeck(spotlightItem)}
                  className="rounded-full border border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-secondary)] cursor-pointer"
                >
                  Open
                </button>
              </div>
              <p className="mt-2 h-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--iu-secondary-text)]" aria-live="polite">
                {deckToast ?? `${savedIds.length} saved · Swipe or tap to inspect`}
              </p>
            </div>
          )}
        </motion.div>

        {/* Responsive Media Grid */}
        <motion.div
          id="gallery-grid"
          layout={!reduce}
          className="scroll-mt-24 mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <GalleryCard
                key={item.id}
                item={item}
                active={activeId === item.id}
                reduce={reduce}
                onOpen={(selected, trigger) => {
                  opener.current = trigger
                  setActiveId(selected.id)
                }}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-10 text-center text-xs text-[var(--iu-muted)]">
          All {imageCount} event photographs are stored locally in{' '}
          <code className="text-[var(--iu-secondary-text)]">/assets/gallery/</code>. The{' '}
          {videoCount} video reels stream on demand from{' '}
          <code className="text-[var(--iu-secondary-text)]">interactup.in</code> to keep the
          repository lightweight.
        </p>
      </div>

      {/* Accessible Lightbox Modal (#gallery-lightbox-modal) */}
      <AnimatePresence>
        {activeItem && (
          <dialog
            ref={mountViewer}
            id="gallery-lightbox-modal"
            onCancel={(event) => {
              event.preventDefault()
              setActiveId(null)
            }}
            onKeyDown={(event) => {
              if (event.key !== 'Tab') return
              const controls = event.currentTarget.querySelectorAll('video[controls], button, a[href]')
              const first = controls[0]
              const last = controls[controls.length - 1]
              if (event.shiftKey && event.target === first) {
                event.preventDefault()
                last.focus()
              } else if (!event.shiftKey && event.target === last) {
                event.preventDefault()
                first.focus()
              }
            }}
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            className="fixed inset-0 z-[75] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.22 }}
              onClick={() => setActiveId(null)}
              className="absolute inset-0 bg-slate-950/75 backdrop-blur-md"
              aria-hidden
            />

            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={reduce ? { duration: 0 } : { duration: 0.24, ease: ORVELLE_EASE }}
              className="relative z-10 flex max-h-[90svh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] shadow-2xl"
            >
              {/* Media Display */}
              <div className="gallery-media relative flex max-h-[60svh] items-center justify-center bg-slate-950">
                {activeItem.type === 'image' ? (
                  <img
                    key={activeItem.id}
                    src={activeItem.src}
                    alt={activeItem.title}
                    className="max-h-[60svh] w-auto object-contain"
                  />
                ) : (
                  <video
                    src={activeItem.src}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="max-h-[60svh] w-full bg-black"
                  />
                )}

                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  aria-label="Close lightbox"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-white backdrop-blur-md transition-colors hover:bg-slate-900 cursor-pointer"
                >
                  <X size={18} aria-hidden />
                </button>

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous item"
                      onClick={() =>
                        setActiveId(
                          filteredItems[(activeIndex - 1 + filteredItems.length) % filteredItems.length].id
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-white backdrop-blur-md transition-colors hover:bg-slate-900 cursor-pointer"
                    >
                      <ChevronLeft size={20} aria-hidden />
                    </button>
                    <button
                      type="button"
                      aria-label="Next item"
                      onClick={() =>
                        setActiveId(filteredItems[(activeIndex + 1) % filteredItems.length].id)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-white backdrop-blur-md transition-colors hover:bg-slate-900 cursor-pointer"
                    >
                      <ChevronRight size={20} aria-hidden />
                    </button>
                  </>
                )}
              </div>

              {/* Caption Footer */}
              <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-full bg-[var(--iu-primary-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--iu-primary)]">
                      {activeItem.tag}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--iu-muted)]">
                      {activeIndex + 1} / {filteredItems.length}
                    </span>
                  </div>
                  <h3
                    key={activeItem.id}
                    id="gallery-lightbox-title"
                    className="font-display text-xl font-bold text-[var(--iu-ink)]"
                  >
                    {activeItem.title}
                  </h3>
                  <p className="max-w-2xl text-sm text-[var(--iu-muted)]">
                    {activeItem.desc}
                  </p>
                </div>

                {activeItem.type === 'video' && (
                  <a
                    href={activeItem.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--iu-border)] bg-[var(--iu-surface)] px-4 py-2 text-xs font-semibold text-[var(--iu-ink)] hover:border-[var(--iu-primary)] sm:self-center"
                  >
                    Open Source <ExternalLink size={13} aria-hidden />
                  </a>
                )}
              </div>
            </motion.div>
          </dialog>
        )}
      </AnimatePresence>
    </section>
  )
}

export default GalleryPage
