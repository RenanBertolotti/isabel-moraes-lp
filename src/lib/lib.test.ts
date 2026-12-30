import { describe, expect, it } from 'vitest'
import { products } from '@/data/products'
import { filterByCategory, paginate } from './catalog'
import { formatPrice, pixPriceCents } from './money'
import { productMessage, whatsappUrl } from './whatsapp'

const plain = (value: string) => value.replace(/\u00a0/g, ' ')

describe('filterByCategory', () => {
  it('returns only the chosen category', () => {
    const bracelets = filterByCategory(products, 'bracelet')
    expect(bracelets.map((p) => p.name)).toEqual([
      'Pulseira Moissanite',
      'Pulseira Moissanite',
      'Pulseira Moissanite Maxi',
      'Pulseira Moissanite Maxi em uso',
    ])
  })

  it('returns every product without a category', () => {
    expect(filterByCategory(products, null)).toHaveLength(16)
  })
})

describe('paginate', () => {
  const items = Array.from({ length: 40 }, (_, i) => i + 1)

  it('shows 16 items per page', () => {
    const first = paginate(items, 1)
    expect(first.items).toEqual(items.slice(0, 16))
    expect(first).toMatchObject({ page: 1, pageCount: 3, from: 1, to: 16, total: 40 })
    expect(paginate(items, 2)).toMatchObject({ from: 17, to: 32 })
    expect(paginate(items, 3).items).toEqual([33, 34, 35, 36, 37, 38, 39, 40])
  })

  it('clamps out-of-range pages', () => {
    expect(paginate(items, 9).page).toBe(3)
    expect(paginate(items, 0).page).toBe(1)
  })

  it('handles an empty list', () => {
    expect(paginate([], 1)).toMatchObject({ items: [], page: 1, pageCount: 1, from: 0, to: 0 })
  })
})

describe('money', () => {
  it('applies 20% off for Pix', () => {
    expect(pixPriceCents(34900)).toBe(27920)
    expect(pixPriceCents(499900)).toBe(399920)
  })

  it('rounds the Pix price to whole cents', () => {
    expect(pixPriceCents(1001)).toBe(801)
    expect(pixPriceCents(1003)).toBe(802)
  })

  it('formats prices in BRL', () => {
    expect(plain(formatPrice(134900))).toBe('R$ 1.349,00')
  })

  it('shows "sob consulta" when there is no price', () => {
    expect(formatPrice(null)).toBe('Valor sob consulta')
  })
})

describe('whatsappUrl', () => {
  const message = productMessage({ code: '108518', name: 'Anel Moissanite' })

  it('mentions the product code and name', () => {
    expect(message).toContain('108518')
    expect(message).toContain('Anel Moissanite')
  })

  it('builds a wa.me link with the number', () => {
    expect(whatsappUrl('Olá & tchau', '5511999999999')).toBe(
      'https://wa.me/5511999999999?text=Ol%C3%A1%20%26%20tchau',
    )
  })

  it('falls back to the contact picker without a number', () => {
    expect(whatsappUrl('Olá', '')).toBe('https://wa.me/?text=Ol%C3%A1')
  })

  it('still identifies products without a code', () => {
    expect(productMessage({ code: null, name: 'Colar Moissanite Maxi' })).toContain(
      'Colar Moissanite Maxi (Linha Moissanite Maxi)',
    )
  })
})
