import { useEffect } from 'react'

const SECTION_LIMIT = 46
const HERO_SELECTOR = '.hero, .cat-hero'
// Deslocamento de cada camada, em fração da altura do hero, ao fim do percurso.
const HERO_SPEED: Record<string, number> = {
  'deco-disc': 0.1,
  'deco-ring': 0.07,
  'deco-ring2': 0.04,
  px: -0.08,
}
const MOBILE_QUERY = '(max-width: 899px)'
const MOBILE_FACTOR = 0.5
const SMOOTHING_MS = 90
const FIRST_FRAME_MS = 1000 / 60
const SETTLED_PX = 0.1

export function heroProgress(scrollY: number, heroHeight: number): number {
  if (heroHeight <= 0) return 0
  return Math.min(1, Math.max(0, scrollY / heroHeight))
}

export function smoothTowards(current: number, target: number, dtMs: number, tauMs = SMOOTHING_MS): number {
  return current + (target - current) * (1 - Math.exp(-dtMs / tauMs))
}

export function heroLayerSpeed(layer: HTMLElement): number {
  const key = Object.keys(HERO_SPEED).find((name) => layer.classList.contains(name))
  return key ? HERO_SPEED[key] : 0
}

export function useParallax() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobile = window.matchMedia(MOBILE_QUERY)
    const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    const heroLayers = layers.filter((layer) => layer.closest(HERO_SELECTOR))
    const sectionLayers = layers.filter((layer) => !layer.closest(HERO_SELECTOR))
    let frame = 0
    let current = 0
    let lastTime: number | null = null
    let snap = true

    const updateSections = () => {
      const middle = window.innerHeight / 2
      for (const layer of sectionLayers) {
        const host = layer.closest('section')
        if (!host) continue
        const rect = host.getBoundingClientRect()
        let offset = (middle - (rect.top + rect.height / 2)) * Number(layer.dataset.parallax)
        if (host.matches('.promo, .editorial')) {
          offset = Math.max(-SECTION_LIMIT, Math.min(SECTION_LIMIT, offset))
        }
        layer.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`
      }
    }

    const applyHero = (progress: number) => {
      const factor = mobile.matches ? MOBILE_FACTOR : 1
      for (const layer of heroLayers) {
        const host = layer.closest('section')!
        const offset = progress * host.offsetHeight * heroLayerSpeed(layer) * factor
        layer.style.transform = offset ? `translate3d(0, ${offset.toFixed(2)}px, 0)` : ''
      }
    }

    const tick = (time: number) => {
      frame = 0
      updateSections()
      const hero = heroLayers[0]?.closest('section')
      if (!hero) return
      const target = heroProgress(window.scrollY, hero.offsetHeight)
      if (snap) {
        current = target
        snap = false
      } else {
        const dt = lastTime === null ? FIRST_FRAME_MS : time - lastTime
        current = smoothTowards(current, target, dt)
      }
      lastTime = time
      if (Math.abs(target - current) < SETTLED_PX / Math.max(1, hero.offsetHeight)) current = target
      applyHero(current)
      if (current !== target) frame = requestAnimationFrame(tick)
      else lastTime = null
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const stop = () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
      frame = 0
      lastTime = null
      for (const layer of layers) layer.style.transform = ''
    }
    const sync = () => {
      stop()
      if (motion.matches) return
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', schedule)
      snap = true
      schedule()
    }

    sync()
    motion.addEventListener('change', sync)
    return () => {
      motion.removeEventListener('change', sync)
      stop()
    }
  }, [])
}
