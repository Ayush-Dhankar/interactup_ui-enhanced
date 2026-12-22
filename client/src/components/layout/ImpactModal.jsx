import { ModalFrame } from './ModalFrame'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Award, MessageCircle, X } from 'lucide-react'
import { EXTERNAL_LINKS, HOME_INITIATIVES, LIVE_PROJECT_TRACKS } from '@/data/mockPublicData'
import { ORVELLE_EASE } from '@/components/ui/Reveal'

const VERIFIED_SNAPSHOT = [
  { value: '6,000+', label: 'Members' },
  { value: '45+', label: 'Campuses' },
  { value: String(LIVE_PROJECT_TRACKS.length), label: 'Live Project Tracks' },
  { value: String(HOME_INITIATIVES.length), label: 'Core Initiatives' },
]

/**
 * Upgraded #impact-showcase-modal preserving interactup.in's dialog behavior
 * using ONLY verified public metrics & links (no invented audit figures).
 */
export function ImpactModal({ open, onClose, onExitComplete }) {
  const reduce = useReducedMotion()

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {open && (
        <ModalFrame
          onClose={onClose}
          id="impact-showcase-modal"
          aria-modal="true"
          aria-labelledby="impact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm"
            aria-hidden
          />

          <motion.div
            id="impact-modal-scroll-body"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={
              reduce ? { duration: 0 } : { duration: 0.36, ease: ORVELLE_EASE }
            }
            className="relative z-10 max-h-[88svh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--iu-border-subtle)] pb-5">
              <div className="space-y-2">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--iu-secondary-text)]">
                  Institutional Impact &amp; Brand Report
                </p>
                <h2
                  id="impact-modal-title"
                  className="inline-flex items-center gap-2.5 font-display text-2xl font-extrabold text-[var(--iu-ink)] sm:text-3xl"
                >
                  <Award size={24} className="shrink-0 text-[var(--iu-primary)]" aria-hidden />
                  <span>InteractUp National Impact &amp; Brand Legacy</span>
                </h2>
              </div>

              <button
                id="btn-close-impact-modal"
                type="button"
                onClick={onClose}
                aria-label="Close Impact & Brand modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] cursor-pointer"
              >
                <X size={17} aria-hidden />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[var(--iu-muted)]">
              Pan-India Ecosystem Across 6,000+ Members &amp; 45+ Campuses — Audited Execution,
              Leadership &amp; Industry Collaboration.
            </p>

            {/* Verified Public Snapshot */}
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {VERIFIED_SNAPSHOT.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] p-4"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--iu-muted)]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-extrabold text-[var(--iu-ink)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Verified Project Tracks Summary */}
            <div className="mt-6 rounded-2xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/55 p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--iu-primary)]">
                Verified Live Project Execution Tracks
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {LIVE_PROJECT_TRACKS.map((t) => (
                  <li
                    key={t.id}
                    className="rounded-full border border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] px-3 py-1 text-xs font-medium text-[var(--iu-ink)]"
                  >
                    {t.title}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[var(--iu-muted)]">
              Dynamic impact events, accountability logs, and admin sync controls inside{' '}
              <code className="text-[var(--iu-secondary-text)]">#impact-showcase-modal</code>{' '}
              require backend/Firebase authentication and are intentionally omitted in UI review mode.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--iu-border-subtle)] pt-5">
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={EXTERNAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-4 py-2 text-xs font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)]"
                >
                  LinkedIn <ArrowUpRight size={13} aria-hidden />
                </a>
                <a
                  href={EXTERNAL_LINKS.whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--iu-secondary)]/40 bg-[var(--iu-secondary-soft)] px-4 py-2 text-xs font-semibold text-[var(--iu-secondary-text)]"
                >
                  <MessageCircle size={13} aria-hidden /> Partner Inquiry
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[var(--iu-primary)] px-5 py-2 text-xs font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95 cursor-pointer"
              >
                Close Report
              </button>
            </div>
          </motion.div>
        </ModalFrame>
      )}
    </AnimatePresence>
  )
}

export default ImpactModal
