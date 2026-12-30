import { MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/variants'
import type { Category, Product } from '@/data/products'
import { categorySearch } from '@/lib/catalog'
import { formatCents, formatPrice, pixPriceCents } from '@/lib/money'
import { productMessage } from '@/lib/whatsapp'
import { WhatsAppLink } from './WhatsAppLink'

const CATEGORY_LABEL: Record<Category, string> = {
  ring: 'Anel',
  earring: 'Brinco',
  necklace: 'Colar',
  bracelet: 'Pulseira',
}

function ProductDetails({ product }: { product: Product }) {
  const { code, name, priceCents } = product
  return (
    <>
      <h3>{name}</h3>
      <div className="meta">
        <span className="code">{code ? `Cód. ${code}` : 'Linha Moissanite Maxi'}</span>
        <span className={priceCents === null ? 'price consulta' : 'price'}>{formatPrice(priceCents)}</span>
      </div>
      <div className="pixline">
        <span className="lbl">{priceCents === null ? 'No Pix' : '20% off no Pix'}</span>
        <span className="val">
          {priceCents === null ? '20% off no Pix' : `${formatCents(pixPriceCents(priceCents))} no Pix`}
        </span>
      </div>
    </>
  )
}

function ProductImage({ product }: { product: Product }) {
  return (
    <img
      src={product.image}
      alt={product.code ? `${product.name} ${product.code}` : product.name}
      data-code={product.code ?? undefined}
      width={400}
      height={400}
      loading="lazy"
      decoding="async"
    />
  )
}

export function FeaturedCard({ product }: { product: Product }) {
  return (
    <Link
      to={{ pathname: '/catalogo', search: new URLSearchParams(categorySearch(product.category)).toString() }}
      className="card"
      data-reveal
    >
      <div className="ph">
        {/* O design da home marca todas as peças em destaque como exclusivas. */}
        <Badge>Peça exclusiva</Badge>
        <ProductImage product={product} />
      </div>
      <div className="info">
        <span className="cat">{CATEGORY_LABEL[product.category]} · Moissanite</span>
        <ProductDetails product={product} />
        <span className="sr-only">Ver categoria no catálogo</span>
      </div>
    </Link>
  )
}

export function CatalogCard({ product }: { product: Product }) {
  return (
    <article className="pcard">
      <div className="ph">
        <ProductImage product={product} />
        {product.exclusive && <Badge>Peça exclusiva</Badge>}
        <Badge variant="tag">{CATEGORY_LABEL[product.category]}</Badge>
      </div>
      <div className="info">
        <ProductDetails product={product} />
        <WhatsAppLink message={productMessage(product)} className={buttonVariants({ variant: 'order' })}>
          <MessageCircle strokeWidth={1.4} aria-hidden />
          Pedir no WhatsApp
        </WhatsAppLink>
      </div>
    </article>
  )
}
