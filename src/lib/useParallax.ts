import { useEffect } from 'react'

const SECTION_LIMIT = 46

export function useParallax() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    let frame = 0

    const update = () => {
      frame = 0
      const middle = window.innerHeight / 2
      for (const layer of layers) {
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
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const stop = () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
      frame = 0
      for (const layer of layers) layer.style.transform = ''
    }
    const sync = () => {
      stop()
      if (motion.matches) return
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', schedule)
      update()
    }

    sync()
    motion.addEventListener('change', sync)
    return () => {
      motion.removeEventListener('change', sync)
      stop()
    }
  }, [])
}
