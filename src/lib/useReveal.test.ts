// @vitest-environment jsdom
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useReveal } from './useReveal'

class FakeObserver {
  static instances: FakeObserver[] = []
  observed = new Set<Element>()
  callback: IntersectionObserverCallback
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    FakeObserver.instances.push(this)
  }
  observe(target: Element) {
    this.observed.add(target)
  }
  unobserve(target: Element) {
    this.observed.delete(target)
  }
  disconnect() {
    this.observed.clear()
  }
  enter(targets: Element[]) {
    const entries = targets.map((target) => ({ target, isIntersecting: true }) as IntersectionObserverEntry)
    this.callback(entries, this as unknown as IntersectionObserver)
  }
}

function Page() {
  useReveal()
  return createElement(
    'div',
    null,
    createElement('section', { 'data-reveal': '' }, 'A'),
    createElement('section', { 'data-reveal': '' }, 'B'),
  )
}

function mockMotion(reduced: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reduced && query.includes('reduce'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
}

let root: Root
const mount = () => act(() => root.render(createElement(Page)))
const targets = () => Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('IntersectionObserver', FakeObserver)
  FakeObserver.instances = []
  const container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
})

afterEach(() => {
  act(() => root.unmount())
  document.body.innerHTML = ''
  vi.unstubAllGlobals()
})

describe('useReveal', () => {
  it('reveals each element once and stops observing it', () => {
    mockMotion(false)
    mount()
    const [observer] = FakeObserver.instances
    const [first, second] = targets()

    expect(document.documentElement.classList.contains('js-reveal')).toBe(true)
    expect(observer.observed.size).toBe(2)
    expect(first.classList.contains('is-revealed')).toBe(false)

    observer.enter([first])
    expect(first.className).toBe('is-revealed')
    expect(observer.observed.has(first)).toBe(false)
    expect(observer.observed.has(second)).toBe(true)
    expect(second.classList.contains('is-revealed')).toBe(false)
  })

  it('staggers elements that enter together', () => {
    mockMotion(false)
    mount()
    FakeObserver.instances[0].enter(targets())
    expect(targets().map((t) => t.style.getPropertyValue('--reveal-delay'))).toEqual(['0ms', '60ms'])
  })

  it('keeps content visible and creates no observer under reduced motion', () => {
    mockMotion(true)
    mount()
    expect(FakeObserver.instances).toHaveLength(0)
    expect(document.documentElement.classList.contains('js-reveal')).toBe(false)
    expect(targets().every((t) => !t.classList.contains('is-revealed'))).toBe(true)
  })

  it('removes the reveal gate on unmount', () => {
    mockMotion(false)
    mount()
    act(() => root.render(null))
    expect(document.documentElement.classList.contains('js-reveal')).toBe(false)
    expect(FakeObserver.instances[0].observed.size).toBe(0)
  })
})
