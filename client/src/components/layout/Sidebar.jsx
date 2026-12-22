import { useEffect, useRef } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react'
import {
  Award,
  Brain,
  Compass,
  Flame,
  Home,
  Images,
  Lock,
  Megaphone,
  Menu,
  MessageCircle,
  Mic,
  Moon,
  Rocket,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react'
import { EXTERNAL_LINKS, SIDEBAR_NAV_ITEMS } from '@/data/mockPublicData'
import './navigation.css'
import { cn } from '@/lib/utils'

const ICON_MAP = {
  Home,
  Compass,
  Mic,
  Images,
  Flame,
  Sparkles,
  Megaphone,
  Users,
  Rocket,
  Brain,
  Award,
}

const GROUPS = ['Explore', 'Practice', 'Community', 'Build']

function Wordmark() {
  return (
    <span className="inline-flex items-baseline gap-0.5 font-display text-xl font-extrabold tracking-tight text-[var(--iu-ink)]">
      InteractUp
      <span
        aria-hidden
        className="ml-0.5 inline-block h-2 w-2 rounded-full bg-[var(--iu-secondary)]"
      />
    </span>
  )
}

export function Sidebar({
  activeView,
  drawerOpen,
  drawerReturnId,
  theme,
  onSelectView,
  onOpenImpactModal,
  onSetDrawerOpen,
  onToggleTheme,
  onOpenLogin,
}) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progressX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.25,
  })

  const openerRef = useRef(null)
  const drawerRef = useRef(null)
  const current = SIDEBAR_NAV_ITEMS.find(item => item.id === activeView)

  useEffect(() => {
    if (!drawerOpen) return undefined
    const drawer = drawerRef.current
    const opener = openerRef.current
    const previousOverflow = document.body.style.overflow
    const onKey = (e) => {
      if (e.key === 'Escape') onSetDrawerOpen(false)
      if (e.key !== 'Tab') return
      const controls = drawer.querySelectorAll('button, a[href]')
      const first = controls[0]
      const last = controls[controls.length - 1]
      if (!drawer.contains(document.activeElement) ||
          document.activeElement === (e.shiftKey ? first : last)) {
        e.preventDefault()
        const target = e.shiftKey ? last : first
        target.focus()
      }
    }
    document.body.style.overflow = 'hidden'
    drawer.inert = false
    const returning = drawerReturnId.current
    drawerReturnId.current = null
    const target = returning && drawer.querySelector('#' + returning)
    if (target) target.scrollIntoView({ block: 'nearest' })
    const initial = target || drawer.querySelector('#sidebar-toggle')
    initial.focus({ preventScroll: true })
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
      // The panel remains mounted briefly during the exit transition.
      drawer.inert = true
      opener?.focus({ preventScroll: true })
    }
  }, [drawerOpen, drawerReturnId, onSetDrawerOpen])

  const isDark = theme === 'dark'

  return (
    <>
      {/* Slim 64px top bar — sidebar hidden by default on ALL viewports */}
      <header
        className="iu-nav-bar fixed inset-x-0 top-0 z-40 h-16 border-b border-[var(--iu-border-subtle)] backdrop-blur-xl transition-colors duration-300"
      >
        <nav
          aria-label="Global top navigation"
          className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-4 sm:px-8"
        >
          {/* Left: Hamburger drawer toggle + InteractUp wordmark */}
          <div className="flex items-center gap-3">
            <button
              id="mobile-sidebar-toggle"
              ref={openerRef}
              type="button"
              onClick={() => onSetDrawerOpen(true)}
              aria-label="Open full navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="main-sidebar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] cursor-pointer"
            >
              <Menu size={18} aria-hidden />
            </button>

            <button
              type="button"
              onClick={() => onSelectView('home')}
              className="rounded-lg py-1 cursor-pointer transition-opacity hover:opacity-85"
              aria-label="InteractUp Home Lounge"
            >
              <Wordmark />
            </button>
            {current && (
              <span className="iu-nav-current" aria-hidden="true">
                <motion.span
                  key={current.id}
                  initial={reduce ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduce ? 0 : .2 }}
                >
                  {current.label}
                </motion.span>
              </span>
            )}
          </div>

          {/* Right: Light/Dark Theme Toggle + Mobile WhatsApp Community + Team Login */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              id="btn-theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
              title={isDark ? 'Switch to Light mode' : 'Toggle Dark Mode'}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] px-3 text-xs font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] cursor-pointer sm:px-3.5"
            >
              {isDark ? (
                <Moon size={15} className="text-[var(--iu-secondary)]" aria-hidden />
              ) : (
                <Sun size={15} className="text-[var(--iu-primary)]" aria-hidden />
              )}
              <span className="hidden sm:inline">{isDark ? 'Dark' : 'Light'}</span>
            </button>

            {/* Preserved original mobile header WhatsApp Community button */}
            <a
              href={EXTERNAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join WhatsApp Community"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--iu-secondary)]/35 bg-[var(--iu-secondary-soft)] text-[var(--iu-secondary-text)] transition-colors hover:border-[var(--iu-secondary)] lg:hidden"
            >
              <MessageCircle size={16} aria-hidden />
            </a>

            <button
              id="btn-team-login-trigger"
              type="button"
              onClick={onOpenLogin}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-3.5 text-xs font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] hover:text-[var(--iu-primary)] cursor-pointer sm:px-4"
            >
              <Lock size={13} aria-hidden />
              <span className="hidden sm:inline">Team Login</span>
              <span className="sm:hidden">Login</span>
            </button>
          </div>
        </nav>

        {/* Subtle scroll-progress hairline synced to page scroll */}
        {!reduce && (
          <motion.div
            aria-hidden="true"
            style={{
              scaleX: progressX,
              background:
                'linear-gradient(90deg, var(--iu-primary) 0%, var(--iu-secondary) 55%, var(--iu-indigo) 100%)',
            }}
            className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left"
          />
        )}
      </header>

      {/* Slide-out full navigation drawer (all 11 verified menu items) */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              id="sidebar-overlay"
              aria-hidden
              onClick={() => onSetDrawerOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.22 }}
              className="fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-sm"
            />

            <motion.aside
              id="main-sidebar"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="InteractUp full navigation menu"
              initial={reduce ? { opacity: 0 } : { x: '-100%' }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: '-100%', transition: { duration: .21, ease: [.4, 0, .8, .3] } }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 0.34, ease: [0.16, 1, 0.3, 1] }
              }
              className="fixed inset-y-0 left-0 z-[60] flex w-[344px] max-w-[92vw] flex-col border-r border-[var(--iu-border-subtle)] shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--iu-border-subtle)] px-5">
                <button
                  type="button"
                  onClick={() => {
                    onSelectView('home')
                    onSetDrawerOpen(false)
                  }}
                  className="cursor-pointer rounded-lg"
                >
                  <Wordmark />
                </button>
                <button
                  id="sidebar-toggle"
                  type="button"
                  onClick={() => onSetDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] cursor-pointer"
                >
                  <X size={17} aria-hidden />
                </button>
              </div>

              {/* Grouped 11 verified links */}
              <nav
                aria-label="Full InteractUp menu"
                data-lenis-prevent
                className="flex-1 overflow-y-auto px-4 py-5"
              >
                <div className="space-y-6">
                  {GROUPS.map((group) => {
                    const items = SIDEBAR_NAV_ITEMS.filter((item) => item.group === group)
                    return (
                      <div key={group}>
                        <p className="mb-2 px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--iu-muted)]">
                          {group}
                        </p>
                        <ul className="space-y-1">
                          {items.map((item, idx) => {
                            const Icon = ICON_MAP[item.icon] || Home
                            const isActive = activeView === item.id
                            return (
                              <motion.li
                                key={item.id}
                                initial={reduce ? false : { opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={
                                  reduce
                                    ? { duration: 0 }
                                    : { duration: 0.24, delay: 0.035 + idx * 0.018, ease: [0.16, 1, 0.3, 1] }
                                }
                              >
                                <a
                                  id={item.id === 'impact' ? 'sidebar-nav-impact' : undefined}
                                  data-view={item.id}
                                  href={item.href}
                                  aria-current={isActive && item.id !== 'impact' ? 'page' : undefined}
                                  onClick={(e) => {
                                    e.preventDefault()
                                    onSetDrawerOpen(false)
                                    if (item.id === 'impact') {
                                      drawerReturnId.current = e.currentTarget.id
                                      onOpenImpactModal()
                                    } else {
                                      onSelectView(item.id)
                                    }
                                  }}
                                  className={cn(
                                    'group relative flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                                    isActive
                                      ? 'font-semibold text-[var(--iu-primary)]'
                                      : 'text-[var(--iu-ink)]/80 hover:bg-[var(--iu-surface)] hover:text-[var(--iu-ink)]'
                                  )}
                                >
                                  {isActive && (
                                    <>
                                      <motion.span
                                        layoutId="drawer-active-bg"
                                        aria-hidden="true"
                                        transition={
                                          reduce
                                            ? { duration: 0 }
                                            : { duration: 0.34, ease: [0.16, 1, 0.3, 1] }
                                        }
                                        className="absolute inset-0 rounded-xl bg-[var(--iu-primary-soft)]"
                                      />
                                      <motion.span
                                        layoutId="drawer-active-rail"
                                        aria-hidden="true"
                                        transition={
                                          reduce
                                            ? { duration: 0 }
                                            : { duration: 0.34, ease: [0.16, 1, 0.3, 1] }
                                        }
                                        className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-[var(--iu-primary)]"
                                      />
                                    </>
                                  )}

                                  <span className="relative z-10 flex min-w-0 items-center gap-3 transition-transform duration-200 group-hover:translate-x-0.5">
                                    <Icon
                                      size={17}
                                      aria-hidden
                                      className={cn(
                                        'shrink-0 transition-colors',
                                        isActive
                                          ? 'text-[var(--iu-primary)]'
                                          : 'text-[var(--iu-muted)] group-hover:text-[var(--iu-ink)]'
                                      )}
                                    />
                                    <span className="truncate">{item.label}</span>
                                  </span>

                                  {isActive && (
                                    <span
                                      aria-hidden
                                      className="relative z-10 h-2 w-2 shrink-0 rounded-full bg-[var(--iu-primary)]"
                                    />
                                  )}
                                </a>
                              </motion.li>
                            )
                          })}
                        </ul>
                      </div>
                    )
                  })}
                </div>
              </nav>

              {/* Drawer Footer */}
              <div className="shrink-0 space-y-2.5 border-t border-[var(--iu-border-subtle)] p-4">
                <button
                  type="button"
                  aria-pressed={isDark}
                  onClick={onToggleTheme}
                  className="flex w-full items-center justify-between rounded-xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] px-3.5 py-2.5 text-xs font-medium text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 text-[var(--iu-muted)]">
                    {isDark ? <Moon size={14} aria-hidden /> : <Sun size={14} aria-hidden />}
                    Appearance
                  </span>
                  <span className="font-semibold text-[var(--iu-ink)]">
                    {isDark ? 'Dark Mode' : 'Light Mode'}
                  </span>
                </button>

                <button
                  type="button"
                  id="sidebar-login-trigger"
                  onClick={(event) => {
                    drawerReturnId.current = event.currentTarget.id
                    onSetDrawerOpen(false)
                    onOpenLogin()
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--iu-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95 cursor-pointer"
                >
                  <Lock size={15} aria-hidden />
                  <span>Team Login</span>
                </button>

                <p className="text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--iu-muted)]">
                  Mock Data · UI Review Mode
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Sidebar
