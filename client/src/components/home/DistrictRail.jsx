import { lazy, Suspense, useEffect, useState } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useScrollTo } from '@/hooks/useScrollTo'
import { DISTRICTS } from '@/data/districts'

const BounceSidebar = lazy(() => import('@/components/viora/BounceSidebar'))
const ScrollProgress = lazy(() => import('@/components/viora/ScrollProgress'))

const RAIL_SECTIONS = DISTRICTS.map(({ id, label }) => ({ id, label }))

export function DistrictRail() {
  const [inRegion, setInRegion] = useState(false)
  const [active, setActive] = useState(0)
  const isDesktop = useMediaQuery('(min-width: 1280px)')
  const scrollTo = useScrollTo()

  useEffect(() => {
    const region = document.getElementById('districts')
    if (!region) return

    const regionIO = new IntersectionObserver(
      ([entry]) => setInRegion(entry.isIntersecting),
      { rootMargin: '-8% 0px -8% 0px' }
    )
    regionIO.observe(region)

    const sectionIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const idx = RAIL_SECTIONS.findIndex((d) => d.id === en.target.id)
            if (idx !== -1) setActive(idx)
          }
        })
      },
      { rootMargin: '-40% 0px -45% 0px' }
    )

    RAIL_SECTIONS.map((d) => document.getElementById(d.id))
      .filter(Boolean)
      .forEach((el) => sectionIO.observe(el))

    return () => {
      regionIO.disconnect()
      sectionIO.disconnect()
    }
  }, [])

  if (!inRegion) return null

  if (isDesktop) {
    return (
      <nav aria-label="Districts" className="fixed left-6 top-1/2 z-40 -translate-y-1/2">
        <Suspense fallback={null}>
          <BounceSidebar
            items={RAIL_SECTIONS.map((d) => d.label)}
            value={active}
            onChange={(i) => scrollTo(`#${RAIL_SECTIONS[i].id}`)}
            dotColor="#F2B84B"
          />
        </Suspense>
      </nav>
    )
  }

  return (
    <Suspense fallback={null}>
      <ScrollProgress
        sections={RAIL_SECTIONS}
        offset={96}
        label="Districts"
        className="bottom-[max(1.25rem,env(safe-area-inset-bottom))]"
      />
    </Suspense>
  )
}

export default DistrictRail
