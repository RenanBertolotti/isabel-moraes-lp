import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import editorialNeck from '@/assets/editorial-neck.webp'
import editorialRing from '@/assets/editorial-ring.webp'
import heroModel from '@/assets/hero-model.webp'
import promoHand from '@/assets/promo-hand.webp'
import { FeaturedCard } from '@/components/ProductCard'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/variants'
import { WhatsAppLink } from '@/components/WhatsAppLink'
import { featuredProducts } from '@/data/products'
import { useReveal } from '@/lib/useReveal'
import { GENERAL_MESSAGE, PIX_MESSAGE } from '@/lib/whatsapp'

const VALUES = [
  { number: '01', title: 'Escolha a dedo', text: 'Cada peça desta seleção passou pelo meu olhar, uma a uma. Poucas opções, todas especiais.' },
  { number: '02', title: 'Atendimento reservado', text: 'Uma conversa só sua, pelo WhatsApp. Eu apresento as peças e ajudo você a encontrar a que combina com o seu estilo.' },
  { number: '03', title: 'Elegância atemporal', text: 'Joias especiais para usar por anos. São clássicos com um toque contemporâneo.' },
]

const STATEMENT = 'Escolhi cada joia desta seleção, uma a uma, pelo acabamento e pela presença. São peças especiais, para quem procura o que é raro encontrar.'.split(' ')

export function HomePage() {
  useReveal()
  return (
    <>
      <section className="hero">
        <div className="stage">
          <div className="copy" data-reveal="hero">
            <div>
              <div className="label kicker">Joias exclusivas · Isabel Moraes</div>
              <h1 className="serif">Joias exclusivas e especiais, <em>escolhidas a dedo.</em></h1>
              <div className="seals">
                <Badge variant="seal">Peças exclusivas</Badge>
                <Badge variant="seal">Seleção limitada</Badge>
                <Badge variant="seal">20% off no Pix</Badge>
              </div>
              <div className="ctas">
                <Link to="/catalogo" className={buttonVariants({ variant: 'dark' })}>Ver o catálogo</Link>
                <WhatsAppLink message={GENERAL_MESSAGE} className={buttonVariants({ variant: 'line' })}>Falar no WhatsApp</WhatsAppLink>
              </div>
            </div>
          </div>
          <div className="deco deco-disc" />
          <div className="deco deco-ring" />
          <div className="deco deco-ring2" />
          <div className="reel">
            <div className="reel-stage">
              <div className="photo" data-reveal="hero">
                <figure className="frame">
                  <div className="window">
                    <img className="model" src={heroModel} alt="Modelo com joias Moissanite" width={1000} height={1778} fetchPriority="high" />
                  </div>
                  <div className="cap">Linha Moissanite</div>
                </figure>
                <div className="seal-float">Poucas unidades</div>
              </div>
              {/* --i é a posição da palavra na frase (0 a 1): define quando ela acende na rolagem. */}
              <p className="statement">
                {STATEMENT.map((word, index) => (
                  <span key={index} style={{ '--i': index / STATEMENT.length } as CSSProperties}>{word} </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="featured">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div className="label">Seleção exclusiva</div>
            <h2 className="serif">Seis peças especiais, escolhidas a dedo</h2>
            <p>Anéis, brincos e colares da linha Moissanite que reuni nesta seleção. Mostro cada uma com código e valor, para você escolher com calma.</p>
          </div>
          <div className="grid3">
            {featuredProducts.map((product) => <FeaturedCard key={product.image} product={product} />)}
          </div>
          <div className="scarcity" data-reveal>Poucas unidades · Seleção limitada · Enquanto durarem as peças desta seleção</div>
        </div>
      </section>

      <section className="promo">
        <div className="inner">
          <div className="mega" aria-hidden>20%</div>
          <div className="pic">
            <div className="deco deco-disc" />
            <div className="deco deco-ring" />
            <div className="deco deco-ring2" />
            <img className="cut" src={promoHand} alt="Mão com joias Moissanite" width={800} height={1414} loading="lazy" />
            <div className="badge">Condição exclusiva · Seleção limitada</div>
          </div>
          <div className="wrap txt">
            <div className="pct" data-reveal>
              <div className="big">20<span>%</span></div>
              <div className="off">off no Pix</div>
            </div>
            <div data-reveal>
              <div className="label">Condição especial no Pix</div>
              <h2 className="serif">Uma condição especial, <em>à altura destas joias exclusivas.</em></h2>
              <p className="body">Reservei uma condição especial para esta seleção: 20% off no pagamento via Pix. Fale comigo no WhatsApp e eu apresento os detalhes.</p>
              <div className="note">Válida enquanto durarem as peças desta seleção</div>
              <div className="ctas">
                <WhatsAppLink message={PIX_MESSAGE} className={buttonVariants({ variant: 'gold' })}>Quero a condição no Pix</WhatsAppLink>
                <Link to="/catalogo" className={buttonVariants({ variant: 'light' })}>Ver o catálogo</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial">
        <div className="deco deco-ring" />
        <div className="wrap editorial-grid">
          <div className="txt" data-reveal>
            <div className="label">Moissanites em tamanho maxi</div>
            <h2 className="serif">Peças de presença, <em>para momentos especiais.</em></h2>
            <p>Os tamanhos maxi destacam o brilho da peça. Escolhi estas peças para quem busca uma joia exclusiva, com presença e elegância.</p>
            <div className="seals">
              <Badge variant="seal">Seleção limitada</Badge>
              <Badge variant="seal">Poucas unidades</Badge>
            </div>
          </div>
          <figure className="fig-neck">
            <div className="window">
              <img src={editorialNeck} alt="Colar e brincos Moissanite" width={700} height={1050} loading="lazy" />
            </div>
            <figcaption>Colar e brincos Moissanite</figcaption>
          </figure>
          <figure className="fig-ring">
            <div className="window">
              <img src={editorialRing} alt="Detalhe de anel Moissanite" width={760} height={717} loading="lazy" />
            </div>
            <figcaption>Detalhe · Anel Moissanite</figcaption>
          </figure>
        </div>
      </section>

      <section className="pillars">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div className="label">O que torna cada peça especial</div>
            <h2 className="serif">Exclusividade que se percebe no detalhe</h2>
          </div>
          <div className="row">
            {VALUES.map((value) => (
              <div className="pillar" key={value.number} data-reveal>
                <div className="n">{value.number}</div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
