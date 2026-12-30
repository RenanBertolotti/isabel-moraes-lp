import { WHATSAPP_NUMBER } from '@/config/site'
import type { Product } from '@/data/products'

export const GENERAL_MESSAGE = 'Olá, Isabel! Gostaria de conhecer as joias da seleção.'
export const PIX_MESSAGE = 'Olá, Isabel! Gostaria de saber mais sobre a condição de 20% off no Pix.'

export function productMessage({ code, name }: Pick<Product, 'code' | 'name'>): string {
  const reference = code ? `cód. ${code}` : 'Linha Moissanite Maxi'
  return `Olá, Isabel! Tenho interesse na peça ${name} (${reference}).`
}

export function whatsappUrl(message: string, number: string = WHATSAPP_NUMBER): string {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}
