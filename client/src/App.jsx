import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { Home } from '@/pages/Home'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const isDesktop = useMediaQuery('(min-width: 1280px)')
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  // Enable Lenis smooth scrolling only on desktop ≥1280px when reduced motion is off
  // (ScrollProgress pill mounts below 1280px where Lenis is off — zero conflict)
  useEffect(() => {
    if (!isDesktop || prefersReducedMotion) {
      window.__interactupLenis = null
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    })
    window.__interactupLenis = lenis

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const tickerFn = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tickerFn)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off('scroll', onScroll)
      gsap.ticker.remove(tickerFn)
      lenis.destroy()
      window.__interactupLenis = null
    }
  }, [isDesktop, prefersReducedMotion])

  return <Home />
}

export default App
