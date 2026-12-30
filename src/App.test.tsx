// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, expect, it, vi } from 'vitest'
import App from './App'
import { GENERAL_MESSAGE, whatsappUrl } from '@/lib/whatsapp'

afterEach(() => {
  vi.unstubAllGlobals()
  window.location.hash = ''
})

it('renders the curation page at #/curadoria', async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('scrollTo', () => {})
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} })
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('reduce'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
  window.location.hash = '#/curadoria'
  const container = document.createElement('div')
  document.body.append(container)
  const root = createRoot(container)
  await act(async () => root.render(<App />))
  await vi.waitFor(() => expect(container.querySelector('.about-hero h1')).not.toBeNull())

  expect(container.querySelector('.menu a.on')?.textContent).toBe('Curadoria')
  expect(container.querySelector('.menu a.on')?.getAttribute('href')).toBe('#/curadoria')
  expect(container.querySelector('.about-closing .ctas a')?.getAttribute('href')).toBe(whatsappUrl(GENERAL_MESSAGE))
  expect(container.querySelector('.about-photo img')?.getAttribute('alt')).toBe('Retrato de Isabel Moraes')

  act(() => root.unmount())
  container.remove()
})
