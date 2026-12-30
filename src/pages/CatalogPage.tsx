import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import catalogModel from '@/assets/catalog-model.webp'
import { CatalogCard } from '@/components/ProductCard'
import { Button } from '@/components/ui/button'
import { buttonVariants } from '@/components/ui/variants'
import { WhatsAppLink } from '@/components/WhatsAppLink'
import { CATEGORIES, products, type Category } from '@/data/products'
import { CATEGORY_PARAM, categoryFromParam, categorySearch, filterByCategory, paginate } from '@/lib/catalog'
import { useParallax } from '@/lib/useParallax'
import { useReveal } from '@/lib/useReveal'
import { GENERAL_MESSAGE } from '@/lib/whatsapp'

const FILTER_LABEL: Record<Category, string> = {
  ring: 'Anéis',
  earring: 'Brincos',
  necklace: 'Colares',
  bracelet: 'Pulseiras',
}

const FILTERS = [
  { category: null, label: 'Todas', count: products.length },
  ...CATEGORIES.map((category) => ({
    category,
    label: FILTER_LABEL[category],
    count: filterByCategory(products, category).length,
  })),
]

export default function CatalogPage() {
  useParallax()
  useReveal()
  const [searchParams, setSearchParams] = useSearchParams()
  const category = categoryFromParam(searchParams.get(CATEGORY_PARAM))
  const [paging, setPaging] = useState({ category, page: 1 })
  const page = paging.category === category ? paging.page : 1
  const gridRef = useRef<HTMLDivElement>(null)
  const catalogRef = useRef<HTMLElement>(null)
  const result = paginate(filterByCategory(products, category), page)
  const view = `${category}-${result.page}`
  const previousView = useRef(view)

  useLayoutEffect(() => {
    if (previousView.current === view) return
    previousView.current = view
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gridRef.current?.animate(
      [
        { opacity: 0, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 400, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    )
  }, [view])

  const selectCategory = (next: Category | null) => {
    setPaging({ category: next, page: 1 })
    setSearchParams(categorySearch(next), { replace: true, state: { keepScroll: true } })
  }
  const goToPage = (next: number) => {
    setPaging({ category, page: next })
    catalogRef.current?.scrollIntoView()
  }

  return (
    <>
      <section className="cat-hero">
        <div className="deco deco-disc" data-parallax="0.06" />
        <div className="deco deco-ring" data-parallax="-0.10" />
        <div className="deco deco-ring2" data-parallax="0.16" />
        <div className="deco deco-line" data-parallax="-0.22" />
        <div className="wrap hero-grid">
          <div className="copy" data-reveal="hero">
            <div className="px" data-parallax="-0.04">
              <div className="label">Catálogo exclusivo · Linha Moissanite</div>
              <h1 className="serif">Todas as peças exclusivas, <em>reunidas para você.</em></h1>
              <p>Aqui estão as joias especiais que escolhi a dedo para esta seleção. Veja com calma, escolha uma categoria ou fale comigo sobre a peça que chamou sua atenção.</p>
              <div className="filters" role="group" aria-label="Filtrar por categoria">
                {FILTERS.map((filter) => (
                  <Button
                    key={filter.label}
                    variant="chip"
                    className={category === filter.category ? 'on' : undefined}
                    aria-pressed={category === filter.category}
                    onClick={() => selectCategory(filter.category)}
                  >
                    {filter.label} · {filter.count}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <div className="photo" data-reveal="hero">
            <figure className="frame">
              <img className="model" src={catalogModel} alt="Modelo com colar e pulseira Moissanite" width={900} height={1193} fetchPriority="high" />
            </figure>
            <div className="seal-float" data-parallax="-0.05">Seleção limitada</div>
          </div>
        </div>
      </section>

      <section className="pixbar">
        <div className="wrap">
          <span className="p">20% off no Pix</span>
          <i />
          <span className="t">Condição especial para esta seleção</span>
          <i />
          <span className="t">Válida enquanto durarem as peças desta seleção</span>
        </div>
      </section>

      <section className="catalog" ref={catalogRef}>
        <div className="wrap">
          <h2 className="sr-only">Peças do catálogo</h2>
          <div className="toolbar" data-reveal>
            <span aria-live="polite">{result.total} {result.total === 1 ? 'peça' : 'peças'}</span>
            <span>Seleção limitada · 20% off no Pix</span>
          </div>
          {result.total === 0 ? (
            <p className="empty">Nenhuma peça encontrada nesta categoria.</p>
          ) : (
            <>
              <div data-reveal>
                <div className="grid4" ref={gridRef}>
                  {result.items.map((product) => <CatalogCard key={product.image} product={product} />)}
                </div>
              </div>
              <nav className="pagination" aria-label="Paginação do catálogo">
                <div className="pages">
                  <Button variant="page" className="nav" disabled={result.page === 1} onClick={() => goToPage(result.page - 1)}>
                    <ArrowLeft size={12} strokeWidth={1.5} aria-hidden />
                    Anterior
                  </Button>
                  {Array.from({ length: result.pageCount }, (_, index) => index + 1).map((number) => (
                    <Button
                      key={number}
                      variant="page"
                      className={number === result.page ? 'on' : undefined}
                      aria-current={number === result.page ? 'page' : undefined}
                      aria-label={`Página ${number}`}
                      onClick={() => goToPage(number)}
                    >
                      {number}
                    </Button>
                  ))}
                  <Button variant="page" className="nav" disabled={result.page === result.pageCount} onClick={() => goToPage(result.page + 1)}>
                    Próxima
                    <ArrowRight size={12} strokeWidth={1.5} aria-hidden />
                  </Button>
                </div>
                <div className="count">Mostrando {result.from}–{result.to} de {result.total}</div>
              </nav>
            </>
          )}
        </div>
      </section>

      <section className="assist">
        <div className="wrap inner" data-reveal>
          <div>
            <h2 className="serif">Procura uma peça especial para você?</h2>
            <p>Conte-me o que você busca. Eu apresento as peças exclusivas e os valores. Se preferir, separo algumas opções no seu estilo.</p>
          </div>
          <WhatsAppLink message={GENERAL_MESSAGE} className={buttonVariants({ variant: 'dark' })}>Falar no WhatsApp</WhatsAppLink>
        </div>
      </section>
    </>
  )
}
