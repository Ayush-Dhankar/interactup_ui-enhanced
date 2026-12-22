import { ModalFrame } from './ModalFrame'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { AlertCircle, Lock, ShieldCheck, X } from 'lucide-react'

/**
 * UI Review Preview of #team-login-modal.
 * Does NOT authenticate against Firebase Auth or /api/portal-data yet.
 */
export function TeamLoginModal({ open, onClose, onExitComplete }) {
  const [email, setEmail] = useState('')
  const [notice, setNotice] = useState('')
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!open) setNotice('')
  }, [open])

  const handlePreviewSubmit = (e) => {
    e.preventDefault()
    setNotice(
      'UI review mode: Firebase Auth and /api/portal-data are not connected yet. No credentials were sent.'
    )
  }

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {open && (
        <ModalFrame
          onClose={onClose}
          id="team-login-modal"
          aria-modal="true"
          aria-labelledby="team-login-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            aria-hidden
          />

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={
              reduce
                ? { duration: 0 }
                : { type: 'spring', stiffness: 340, damping: 30 }
            }
            className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--iu-primary-soft)] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--iu-primary)]">
                  <ShieldCheck size={12} aria-hidden />
                  UI Review Preview
                </span>
                <h2
                  id="team-login-title"
                  className="font-display text-2xl font-bold text-[var(--iu-ink)]"
                >
                  Team &amp; Member Login
                </h2>
              </div>
              <button
                id="btn-close-team-login"
                type="button"
                onClick={onClose}
                aria-label="Close Team Login modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] cursor-pointer"
              >
                <X size={17} aria-hidden />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--iu-muted)]">
              Preserved entry point for the National Core Committee &amp; Member Portal
              (leaderboard, tasks, ratings, activity, demerits, logs, vault, and admin tools).
            </p>

            <form onSubmit={handlePreviewSubmit} className="mt-5 space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="team-login-email"
                  className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--iu-muted)]"
                >
                  Member Email
                </label>
                <input
                  id="team-login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="member@interactup.in"
                  className="w-full rounded-xl border border-[var(--iu-border)] bg-[var(--iu-surface)] px-3.5 py-2.5 text-sm text-[var(--iu-ink)] placeholder:text-[var(--iu-muted)]/70 focus:border-[var(--iu-primary)] focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] p-3 text-xs leading-relaxed text-[var(--iu-muted)]">
                <strong className="text-[var(--iu-ink)]">Backend status:</strong> Not connected.
                Firebase Auth (<code className="text-[var(--iu-secondary-text)]">interactup_config</code>) and{' '}
                <code className="text-[var(--iu-secondary-text)]">/api/portal-data</code> schemas require
                verification before enabling live login.
              </div>

              {notice && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-xl border border-[var(--iu-secondary)]/40 bg-[var(--iu-secondary-soft)] p-3 text-xs text-[var(--iu-ink)]"
                >
                  <AlertCircle size={15} className="mt-0.5 shrink-0 text-[var(--iu-secondary-text)]" aria-hidden />
                  <span>{notice}</span>
                </div>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--iu-primary)] px-5 py-3 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95 cursor-pointer"
              >
                <Lock size={15} aria-hidden />
                <span>Preview Login Flow (Offline)</span>
              </button>
            </form>
          </motion.div>
        </ModalFrame>
      )}
    </AnimatePresence>
  )
}

export default TeamLoginModal
