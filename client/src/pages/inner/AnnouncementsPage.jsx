import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Megaphone, Radio } from 'lucide-react'
import { ANNOUNCEMENTS_VERIFIED } from '@/data/innerPagesData'
import { EXTERNAL_LINKS } from '@/data/mockPublicData'
import { ORVELLE_EASE, Reveal } from '@/components/ui/Reveal'
import { BlurText } from '@/components/viora/BlurText'

const TAG_STYLE = {
  primary: 'bg-[var(--iu-primary-soft)] text-[var(--iu-primary)]',
  secondary: 'bg-[var(--iu-secondary-soft)] text-[var(--iu-secondary-text)]',
  indigo: 'bg-[var(--iu-indigo-soft)] text-[var(--iu-indigo)]',
}

export function AnnouncementsPage() {
  const reduce = useReducedMotion()
  const [featured, ...rest] = ANNOUNCEMENTS_VERIFIED

  return (
    <section
      id="view-announcements"
      className="min-h-[100svh] bg-[var(--iu-bg)] pb-20 pt-24 sm:pt-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Dispatch Masthead */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: ORVELLE_EASE }}
          className="flex flex-col justify-between gap-4 border-b border-[var(--iu-border-subtle)] pb-8 sm:flex-row sm:items-end"
        >
          <div className="space-y-2.5">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--iu-primary)]">
              <Radio size={13} aria-hidden />
              Live Hub Console
            </p>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--iu-ink)] sm:text-5xl">
              <BlurText as="span" text="Announcements &" immediate delay={50} stepDuration={0.3} />{' '}
              <BlurText
                as="span"
                text="Newsletters"
                immediate
                delay={75}
                stepDuration={0.32}
                segmentClassName="gradient-word"
              />
            </h1>
            <p className="max-w-xl text-sm text-[var(--iu-muted)] sm:text-base">
              Stay updated with live community milestones, debate schedules, and open workshop
              slots.
            </p>
          </div>
          <a
            href={EXTERNAL_LINKS.whatsappCommunity}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--iu-border)] bg-[var(--iu-surface)] px-4 py-2 text-xs font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] sm:self-end"
          >
            <span>Live WhatsApp Feed</span>
            <ArrowUpRight size={14} aria-hidden />
          </a>
        </motion.div>

        {/* Featured Editorial Dispatch */}
        {featured && (
          <Reveal className="mt-10">
            <article className="relative overflow-hidden rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/75 p-7 shadow-[var(--iu-card-shadow)] sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${TAG_STYLE[featured.accent]}`}
                >
                  {featured.tag}
                </span>
                <span className="font-mono text-xs text-[var(--iu-muted)]">
                  {featured.date}
                </span>
              </div>

              <h2 className="mt-5 max-w-3xl font-display text-2xl font-extrabold leading-tight text-[var(--iu-ink)] sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--iu-muted)] sm:text-base">
                {featured.body}
              </p>

              {featured.cta && (
                <div className="mt-7">
                  <a
                    href={EXTERNAL_LINKS.whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--iu-primary)] px-6 py-3 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95"
                  >
                    <span>{featured.cta}</span>
                    <ArrowUpRight size={15} aria-hidden />
                  </a>
                </div>
              )}
            </article>
          </Reveal>
        )}

        {/* Vertical Chronological Ledger */}
        <Reveal className="mt-12">
          <div className="divide-y divide-[var(--iu-border-subtle)] border-y border-[var(--iu-border-subtle)]">
            {rest.map((item) => (
              <article
                key={item.id}
                className="grid gap-4 py-8 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-8"
              >
                <div className="space-y-2">
                  <span className="block font-mono text-xs text-[var(--iu-muted)]">
                    {item.date}
                  </span>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${TAG_STYLE[item.accent]}`}
                  >
                    {item.tag}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-xl font-bold text-[var(--iu-ink)] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-[var(--iu-muted)] sm:text-[15px]">
                    {item.body}
                  </p>
                  {item.cta && (
                    <a
                      href={EXTERNAL_LINKS.whatsappCommunity}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="touch-invite inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[var(--iu-primary)] hover:underline"
                    >
                      <span>{item.cta}</span>
                      <ArrowUpRight size={14} aria-hidden />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        {/* Honest Runtime Sync Notice */}
        <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/50 p-4 text-xs leading-relaxed text-[var(--iu-muted)]">
          <Megaphone size={15} className="mt-0.5 shrink-0 text-[var(--iu-secondary-text)]" aria-hidden />
          <span>
            Showing the 3 publicly verified dispatches from interactup.in. Additional live
            announcements load from the backend / Firestore feed once API contracts are connected.
          </span>
        </div>
      </div>
    </section>
  )
}

export default AnnouncementsPage
