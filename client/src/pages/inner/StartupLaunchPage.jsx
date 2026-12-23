import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Rocket } from 'lucide-react'
import { STARTUP_GUIDELINES } from '@/data/innerPagesData'
import { EXTERNAL_LINKS } from '@/data/mockPublicData'
import { ORVELLE_EASE, Reveal } from '@/components/ui/Reveal'
import { BlurText } from '@/components/viora/BlurText'

export function StartupLaunchPage() {
  const reduce = useReducedMotion()

  return (
    <section
      id="view-startup"
      className="min-h-[100svh] bg-[var(--iu-bg)] pb-20 pt-24 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Asymmetric Playbook Header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: ORVELLE_EASE }}
          className="grid gap-10 border-b border-[var(--iu-border-subtle)] pb-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center"
        >
          <div className="space-y-3 sm:space-y-4">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--iu-primary)]">
              <Rocket size={13} aria-hidden />
              Builders Launchpad
            </p>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--iu-ink)] sm:text-5xl">
              <BlurText as="span" text="Startup" immediate delay={55} stepDuration={0.3} />{' '}
              <BlurText
                as="span"
                text="Launchpad"
                immediate
                delay={80}
                stepDuration={0.32}
                segmentClassName="gradient-word"
              />
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--iu-muted)]">
              Turn theories into real execution. Co-create early-stage products and track
              operational checklists. Zero transactional card-swapping — just peer ownership.
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--iu-secondary-text)]">
              Co-Founder Matching Portal
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[var(--iu-ink)]">
              Submit Your Startup Idea Outline
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--iu-muted)]">
              List what operational skills you are seeking. Our community matches you directly
              with compatible builder profiles.
            </p>
            <a
              href={EXTERNAL_LINKS.formPrimary}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--iu-primary)] px-6 py-3 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95"
            >
              <span>Submit Pitch Deck</span>
              <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
        </motion.div>

        {/* Numbered Operating Playbook */}
        <Reveal className="pt-14">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--iu-secondary-text)]">
            Startup Check-in Guidelines
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--iu-muted)] sm:text-base">
            Our weekly peer checking session focuses on getting early feedback, resolving launch
            roadblocks, and building minimum viable products.
          </p>

          <ol className="mt-10 divide-y divide-[var(--iu-border-subtle)] border-y border-[var(--iu-border-subtle)]">
            {STARTUP_GUIDELINES.map((item) => (
              <li
                key={item.num}
                className="grid gap-3 py-8 sm:grid-cols-[80px_240px_minmax(0,1fr)] sm:items-baseline sm:gap-6"
              >
                <span className="font-display text-3xl font-extrabold tabular-nums text-[var(--iu-primary)]">
                  {item.num}
                </span>
                <h3 className="font-display text-xl font-bold text-[var(--iu-ink)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--iu-muted)] sm:text-base">
                  {item.desc}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}

export default StartupLaunchPage
