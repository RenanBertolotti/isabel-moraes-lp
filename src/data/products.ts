import ring108518 from '@/assets/products/ring-108518.webp'
import ring109250 from '@/assets/products/ring-109250.webp'
import earring215994 from '@/assets/products/earring-215994.webp'
import earring215996 from '@/assets/products/earring-215996.webp'
import necklace503900 from '@/assets/products/necklace-503900.webp'
import necklace506897 from '@/assets/products/necklace-506897.webp'
import bracelet404320 from '@/assets/products/bracelet-404320.webp'
import bracelet405004 from '@/assets/products/bracelet-405004.webp'
import ringMaxiSolitaire from '@/assets/products/ring-maxi-solitaire.webp'
import ringsMaxiSolitaire from '@/assets/products/rings-maxi-solitaire.webp'
import earringsMaxiSolitaire from '@/assets/products/earrings-maxi-solitaire.webp'
import earringEarJacket from '@/assets/products/earring-ear-jacket.webp'
import necklaceMaxi from '@/assets/products/necklace-maxi.webp'
import pendantDrop from '@/assets/products/pendant-drop.webp'
import braceletMaxi from '@/assets/products/bracelet-maxi.webp'
import braceletMaxiWorn from '@/assets/products/bracelet-maxi-worn.webp'

export const CATEGORIES = ['ring', 'earring', 'necklace', 'bracelet'] as const
export type Category = (typeof CATEGORIES)[number]

export type Product = {
  // null quando o design aprovado não traz código para a peça.
  code: string | null
  name: string
  category: Category
  // null significa "sob consulta".
  priceCents: number | null
  image: string
  exclusive: boolean
}

export const products: readonly Product[] = [
  { code: '108518', name: 'Anel Moissanite', category: 'ring', priceCents: 34900, image: ring108518, exclusive: false },
  { code: '109250', name: 'Anel Moissanite', category: 'ring', priceCents: 44900, image: ring109250, exclusive: false },
  { code: '215994', name: 'Brinco Moissanite 10 mm', category: 'earring', priceCents: 34900, image: earring215994, exclusive: false },
  { code: '215996', name: 'Brinco Moissanite 12 mm', category: 'earring', priceCents: 44900, image: earring215996, exclusive: false },
  { code: '503900', name: 'Colar Moissanite', category: 'necklace', priceCents: 134900, image: necklace503900, exclusive: true },
  { code: '506897', name: 'Colar Moissanite', category: 'necklace', priceCents: 499900, image: necklace506897, exclusive: true },
  { code: '404320', name: 'Pulseira Moissanite', category: 'bracelet', priceCents: 42900, image: bracelet404320, exclusive: false },
  { code: '405004', name: 'Pulseira Moissanite', category: 'bracelet', priceCents: 229900, image: bracelet405004, exclusive: true },
  { code: null, name: 'Anel Solitário Moissanite Maxi', category: 'ring', priceCents: null, image: ringMaxiSolitaire, exclusive: false },
  { code: null, name: 'Anéis Solitários Moissanite Maxi', category: 'ring', priceCents: null, image: ringsMaxiSolitaire, exclusive: false },
  { code: null, name: 'Brincos Solitários Moissanite Maxi', category: 'earring', priceCents: null, image: earringsMaxiSolitaire, exclusive: false },
  { code: null, name: 'Brinco Moissanite Ear Jacket', category: 'earring', priceCents: null, image: earringEarJacket, exclusive: false },
  { code: null, name: 'Colar Moissanite Maxi', category: 'necklace', priceCents: null, image: necklaceMaxi, exclusive: true },
  { code: null, name: 'Pingente Gota Moissanite Cravejado', category: 'necklace', priceCents: null, image: pendantDrop, exclusive: true },
  { code: null, name: 'Pulseira Moissanite Maxi', category: 'bracelet', priceCents: null, image: braceletMaxi, exclusive: false },
  { code: null, name: 'Pulseira Moissanite Maxi em uso', category: 'bracelet', priceCents: null, image: braceletMaxiWorn, exclusive: false },
]

export const featuredProducts = products.slice(0, 6)
