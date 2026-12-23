import { BlurText } from '@/components/viora/BlurText'
import { cn } from '@/lib/utils'

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  blur = true,
  className,
}) {
  return (
    <div
      className={cn(
        'max-w-2xl space-y-3',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--iu-primary)]">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="text-3xl font-extrabold tracking-tight text-[var(--iu-ink)] sm:text-4xl lg:text-[2.65rem]"
      >
        {blur && typeof title === 'string' ? (
          <BlurText
            as="span"
            text={title}
            animateBy="words"
            direction="bottom"
            delay={42}
            stepDuration={0.3}
          />
        ) : (
          title
        )}
      </h2>
      {subtitle && (
        <p className="text-base leading-relaxed text-[var(--iu-muted)] sm:text-[1.05rem]">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
