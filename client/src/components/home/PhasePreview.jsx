import { ArrowLeft, ArrowUpRight, Layers } from 'lucide-react'
import { BoothOrb } from '@/components/home/BoothOrb'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function PhasePreview({ item, onBackHome }) {
  return (
    <section
      id={`view-${item.id}`}
      className="flex min-h-[82svh] w-full items-center bg-[var(--iu-bg)] px-5 pb-20 pt-28 sm:px-8"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-10 rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/70 p-8 shadow-[var(--iu-card-shadow)] sm:p-12 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--iu-primary-soft)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--iu-primary)]">
            <Layers size={12} aria-hidden />
            {item.phase} · Pending Approval
          </span>

          <SectionHeading
            title={item.label}
            subtitle={`Verified route/anchor preserved (${item.routeNote}). Full redesign of this view is queued for ${item.phase} once Phase 1 (Electric Campus Home + Drawer) is approved.`}
          />

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--iu-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95 cursor-pointer"
            >
              <ArrowLeft size={15} aria-hidden />
              <span>Back to Home Lounge</span>
            </button>

            {item.externalHref && (
              <a
                href={item.externalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)]"
              >
                <span>Open Live Reference</span>
                <ArrowUpRight size={15} aria-hidden />
              </a>
            )}
          </div>
        </div>

        <div className="flex justify-center">
          <BoothOrb sizeOverride={160} />
        </div>
      </div>
    </section>
  )
}

export default PhasePreview
