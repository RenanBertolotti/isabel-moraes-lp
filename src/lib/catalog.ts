import { CATEGORIES, type Category, type Product } from '@/data/products'

export const PAGE_SIZE = 16

export const CATEGORY_PARAM = 'categoria'

const CATEGORY_SLUG: Record<Category, string> = {
  ring: 'aneis',
  earring: 'brincos',
  necklace: 'colares',
  bracelet: 'pulseiras',
}

export function categoryFromParam(value: string | null): Category | null {
  return CATEGORIES.find((category) => CATEGORY_SLUG[category] === value) ?? null
}

export function categorySearch(category: Category | null): Record<string, string> {
  return category ? { [CATEGORY_PARAM]: CATEGORY_SLUG[category] } : {}
}

export function filterByCategory(items: readonly Product[], category: Category | null): readonly Product[] {
  return category === null ? items : items.filter((item) => item.category === category)
}

export function paginate<T>(items: readonly T[], page: number, pageSize = PAGE_SIZE) {
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize))
  const current = Math.min(Math.max(1, page), pageCount)
  const start = (current - 1) * pageSize
  const pageItems = items.slice(start, start + pageSize)
  return {
    items: pageItems,
    page: current,
    pageCount,
    from: pageItems.length ? start + 1 : 0,
    to: start + pageItems.length,
    total: items.length,
  }
}
