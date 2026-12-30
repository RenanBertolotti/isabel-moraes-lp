// @vitest-environment jsdom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, useLocation } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import CatalogPage from './CatalogPage'

let root: Root
let container: HTMLElement

function Location() {
  return <output>{useLocation().search}</output>
}

function renderAt(url: string) {
  act(() =>
    root.render(
      <MemoryRouter initialEntries={[url]}>
        <CatalogPage />
        <Location />
      </MemoryRouter>,
    ),
  )
}

const activeChip = () => container.querySelector('.chip[aria-pressed="true"]')?.textContent
const cardCount = () => container.querySelectorAll('.pcard').length

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('reduce'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
  container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

describe('CatalogPage category param', () => {
  it('activates the filter for a valid param', () => {
    renderAt('/catalogo?categoria=colares')
    expect(activeChip()).toBe('Colares · 4')
    expect(cardCount()).toBe(4)
  })

  it.each(['/catalogo?categoria=relogios', '/catalogo'])('shows every piece for %s', (url) => {
    renderAt(url)
    expect(activeChip()).toBe('Todas · 16')
    expect(cardCount()).toBe(16)
  })

  it('updates the URL when a chip is selected', () => {
    renderAt('/catalogo')
    const chips = Array.from(container.querySelectorAll<HTMLButtonElement>('.chip'))
    act(() => chips[1].click())
    expect(container.querySelector('output')?.textContent).toBe('?categoria=aneis')
    expect(activeChip()).toBe('Anéis · 4')
    act(() => chips[0].click())
    expect(container.querySelector('output')?.textContent).toBe('')
  })
})
