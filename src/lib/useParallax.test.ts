// @vitest-environment jsdom
import { act, createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { describe, expect, it, vi } from 'vitest'
import { heroLayerSpeed, heroProgress, smoothTowards } from './useParallax'

describe('heroProgress', () => {
  it('is 0 at scroll 0', () => {
    expect(heroProgress(0, 820)).toBe(0)
  })

  it('clamps to 0..1', () => {
    expect(heroProgress(-50, 820)).toBe(0)
    expect(heroProgress(410, 820)).toBe(0.5)
    expect(heroProgress(5000, 820)).toBe(1)
    expect(heroProgress(10, 0)).toBe(0)
  })
})

describe('smoothTowards', () => {
  const simulate = (fps: number, durationMs: number) => {
    let value = 0
    const dt = 1000 / fps
    for (let t = 0; t < durationMs - 1e-6; t += dt) value = smoothTowards(value, 100, dt)
    return value
  }

  it('reaches the same value at 30, 60 and 120 fps', () => {
    const at60 = simulate(60, 300)
    expect(simulate(30, 300)).toBeCloseTo(at60, 6)
    expect(simulate(120, 300)).toBeCloseTo(at60, 6)
    expect(at60).toBeGreaterThan(90)
    expect(at60).toBeLessThan(100)
  })
})

describe('heroLayerSpeed', () => {
  const layer = (...classes: string[]) => ({ classList: { contains: (c: string) => classes.includes(c) } }) as unknown as HTMLElement

  it('keeps the model, badge and frame anchored', () => {
    expect(heroLayerSpeed(layer('model'))).toBe(0)
    expect(heroLayerSpeed(layer('seal-float'))).toBe(0)
  })

  it('moves rear decoration slower than the page and the text ahead of it', () => {
    expect(heroLayerSpeed(layer('deco', 'deco-disc'))).toBeGreaterThan(0)
    expect(heroLayerSpeed(layer('px'))).toBeLessThan(0)
  })
})

describe('useParallax under reduced motion', () => {
  it('applies no transform to hero or section layers', async () => {
    const { useParallax } = await import('./useParallax')
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query.includes('reduce'),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }))
    function Page() {
      useParallax()
      return createElement(
        'div',
        null,
        createElement('section', { className: 'hero' }, createElement('div', { className: 'px', 'data-parallax': '-0.04' })),
        createElement('section', { className: 'promo' }, createElement('div', { className: 'deco', 'data-parallax': '0.05' })),
      )
    }
    Object.defineProperty(window, 'scrollY', { value: 300, configurable: true })
    const container = document.createElement('div')
    document.body.append(container)
    const root = createRoot(container)
    await act(async () => root.render(createElement(Page)))
    await new Promise((resolve) => setTimeout(resolve, 50))
    const transforms = Array.from(container.querySelectorAll<HTMLElement>('[data-parallax]')).map((el) => el.style.transform)
    expect(transforms).toEqual(['', ''])
    act(() => root.unmount())
    vi.unstubAllGlobals()
  })
})
