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
import { useParallax } from '@/lib/useParallax'
import { useReveal } from '@/lib/useReveal'
import { GENERAL_MESSAGE, PIX_MESSAGE } from '@/lib/whatsapp'

const VALUES = [
  { number: '01', title: 'Escolha a dedo', text: 'Cada peça desta seleção passou pelo meu olhar, uma a uma. Poucas opções, todas especiais.' },
  { number: '02', title: 'Atendimento reservado', text: 'Uma conversa só sua, pelo WhatsApp. Eu apresento as peças e ajudo você a encontrar a que combina com o seu estilo.' },
  { number: '03', title: 'Elegância atemporal', text: 'Joias especiais para usar por anos. São clássicos com um toque contemporâneo.' },
]

export function HomePage() {
  useParallax()
  useReveal()
  return (
    <>
      <section className="hero">
        <div className="copy" data-reveal="hero">
          <div className="px" data-parallax="-0.04">
            <div className="label kicker">Joias exclusivas · Isabel Moraes</div>
            <h1 className="serif">Joias exclusivas e especiais, <em>escolhidas a dedo.</em></h1>
            <p className="lead">Escolhi cada joia desta seleção, uma a uma, pelo acabamento e pela presença. São peças especiais, para quem procura o que é raro encontrar.</p>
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
        <div className="deco deco-disc" data-parallax="0.06" />
        <div className="deco deco-ring" data-parallax="-0.10" />
        <div className="deco deco-ring2" data-parallax="0.16" />
        <div className="deco deco-line" data-parallax="-0.22" />
        <div className="photo" data-reveal="hero">
          <img className="model" data-parallax="0.14" src={heroModel} alt="Modelo com joias Moissanite" width={1000} height={1778} fetchPriority="high" />
          <div className="seal-float" data-parallax="-0.05">Poucas unidades</div>
          <div className="cap">Linha Moissanite</div>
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
          <div className="pic">
            <div className="deco deco-disc" data-parallax="0.05" />
            <div className="deco deco-ring" data-parallax="-0.09" />
            <div className="deco deco-ring2" data-parallax="0.16" />
            <img className="cut" src={promoHand} alt="Mão com joias Moissanite" width={800} height={1414} loading="lazy" />
            <div className="badge" data-parallax="-0.05">Condição exclusiva · Seleção limitada</div>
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

      <section className="editorial" id="curation">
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
          <figure className="cutfig colo">
            <div className="deco deco-disc" data-parallax="0.05" />
            <div className="deco deco-ring" data-parallax="-0.08" />
            <img className="cut" data-parallax="0.14" src={editorialNeck} alt="Colar e brincos Moissanite" width={700} height={1050} loading="lazy" />
            <figcaption data-parallax="-0.04">Colar e brincos Moissanite</figcaption>
          </figure>
          <figure className="cutfig anel">
            <div className="deco deco-ring2" data-parallax="0.07" />
            <img className="cut" data-parallax="-0.10" src={editorialRing} alt="Detalhe de anel Moissanite" width={760} height={717} loading="lazy" />
            <figcaption data-parallax="0.04">Detalhe · Anel Moissanite</figcaption>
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
