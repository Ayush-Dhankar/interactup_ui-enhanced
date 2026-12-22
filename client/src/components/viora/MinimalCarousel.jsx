import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { MoreHorizontal, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function MinimalCarousel({ cards = [], onExplore }) {
  const [activeId, setActiveId] = useState(null)
  const reduce = useReducedMotion()
  const spring = reduce ? { duration: 0 } : { type: 'spring', bounce: 0.2, duration: 0.6 }

  useEffect(() => {
    if (activeId && !cards.some((c) => c.id === activeId)) setActiveId(null)
  }, [cards, activeId])

  useEffect(() => {
    if (!activeId) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveId(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [activeId])

  const activeCard = cards.find((c) => c.id === activeId)
  const secondaryCards = cards.filter((c) => c.id !== activeId)

  return (
    <div className="min-h-full w-full flex items-center justify-center bg-transparent">
      <div
        className="w-full flex flex-col items-center justify-center px-3 sm:px-4 select-none font-sans"
        onClick={(e) => {
          if (e.target === e.currentTarget) setActiveId(null)
        }}
      >
        <div className="w-full max-w-[540px]">
          <motion.div layout className="flex flex-col gap-3">
            <AnimatePresence mode="popLayout">
              {activeCard && (
                <motion.div
                  key={activeCard.id}
                  layoutId={activeCard.id}
                  transition={spring}
                  className={cn(
                    'relative flex w-full flex-col justify-between rounded-[28px] sm:rounded-[32px]',
                    'p-4 sm:p-5 shadow-2xl min-h-44 sm:h-48',
                    activeCard.surface
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-night/10 shrink-0">
                      <activeCard.icon size={24} aria-hidden />
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onExplore?.(activeCard)
                      }}
                      className={cn(
                        'flex items-center gap-1.5 rounded-full px-3 py-1.5 sm:px-4 sm:py-2',
                        'text-xs sm:text-sm font-semibold backdrop-blur-md transition-colors',
                        activeCard.chip
                      )}
                    >
                      Explore <ArrowRight size={14} aria-hidden />
                    </button>
                  </div>

                  <div className="mt-4 overflow-hidden">
                    <h3 className="text-xl sm:text-2xl font-semibold leading-tight truncate">
                      {activeCard.title}
                    </h3>
                    {activeCard.value && (
                      <p className="text-xs sm:text-sm font-bold uppercase tracking-wide mt-0.5">
                        {activeCard.value}
                      </p>
                    )}
                    {activeCard.blurb && (
                      <p className="text-sm sm:text-base mt-2 line-clamp-2">
                        {activeCard.blurb}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              layout
              className={cn(
                'grid gap-2 sm:gap-3 transition-all duration-500',
                activeId ? 'grid-cols-3' : 'grid-cols-2'
              )}
            >
              {(activeId ? secondaryCards : cards).map((card) => (
                <motion.button
                  key={card.id}
                  type="button"
                  layoutId={card.id}
                  transition={spring}
                  aria-pressed={activeId === card.id}
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveId(card.id)
                  }}
                  className={cn(
                    'relative flex flex-col justify-between cursor-pointer text-left',
                    'rounded-[22px] sm:rounded-[28px] p-3 sm:p-4 shadow-lg',
                    card.surface,
                    activeId ? 'h-24 sm:h-28' : 'h-28 sm:h-32'
                  )}
                >
                  <div className="flex items-start justify-between">
                    <card.icon size={activeId ? 20 : 26} aria-hidden className="shrink-0" />
                    <span className="rounded-full bg-night/10 p-1 sm:p-1.5" aria-hidden>
                      <MoreHorizontal size={14} />
                    </span>
                  </div>
                  <div className="mt-1 overflow-hidden text-left">
                    <h4
                      className={cn(
                        'font-medium leading-tight truncate',
                        activeId ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
                      )}
                    >
                      {card.title}
                    </h4>
                    {card.value && (
                      <p className="text-xs sm:text-sm font-bold uppercase tracking-wide truncate">
                        {card.value}
                      </p>
                    )}
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default MinimalCarousel
