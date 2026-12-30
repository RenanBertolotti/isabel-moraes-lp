const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function formatCents(cents: number): string {
  return brl.format(cents / 100)
}

export function formatPrice(priceCents: number | null): string {
  return priceCents === null ? 'Valor sob consulta' : formatCents(priceCents)
}

export function pixPriceCents(priceCents: number): number {
  return Math.round((priceCents * 80) / 100)
}
