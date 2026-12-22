import { lazy, Suspense } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

const FluidOrb = lazy(() => import('@/components/viora/FluidOrb'))

export function BoothOrb({ className, sizeOverride }) {
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const size = sizeOverride ?? (isDesktop ? 220 : 150)

  return (
    <Suspense
      fallback={
        <div
          aria-hidden
          className={cn('orb-fallback', className)}
          style={{ width: size, height: size }}
        />
      }
    >
      <FluidOrb size={size} color="#2563EB" className={className} />
    </Suspense>
  )
}

export default BoothOrb
