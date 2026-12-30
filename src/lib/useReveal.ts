import { useLayoutEffect } from 'react'

const STAGGER_MS = 60
const MAX_STAGGER_STEPS = 4

export function useReveal() {
  useLayoutEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || typeof IntersectionObserver === 'undefined') return

    const root = document.documentElement
    const observer = new IntersectionObserver((entries) => {
      let step = 0
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const target = entry.target as HTMLElement
        target.style.setProperty('--reveal-delay', `${Math.min(step++, MAX_STAGGER_STEPS) * STAGGER_MS}ms`)
        target.classList.add('is-revealed')
        observer.unobserve(target)
      }
    })

    root.classList.add('js-reveal')
    for (const target of document.querySelectorAll('[data-reveal]:not(.is-revealed)')) observer.observe(target)

    const stop = () => {
      observer.disconnect()
      root.classList.remove('js-reveal')
    }
    motion.addEventListener('change', stop)
    return () => {
      motion.removeEventListener('change', stop)
      stop()
    }
  }, [])
}
