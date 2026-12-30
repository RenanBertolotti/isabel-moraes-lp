import { Link } from 'react-router'
import portrait from '@/assets/isabel-portrait.webp'
import { buttonVariants } from '@/components/ui/variants'
import { WhatsAppLink } from '@/components/WhatsAppLink'
import { useReveal } from '@/lib/useReveal'
import { GENERAL_MESSAGE } from '@/lib/whatsapp'

const CURATION = [
  { number: '01', title: 'Peça a peça', text: 'Escolho cada peça olhando o acabamento, o conforto, a proporção e a versatilidade para a rotina de quem trabalha e brilha.' },
  { number: '02', title: 'Menos e melhor', text: 'Prefiro menos opções, mais certeiras. Cada peça é escolhida, não apenas vendida.' },
  { number: '03', title: 'Para durar', text: 'Busco peças para usar por anos, não por uma estação. Clássicos com um toque contemporâneo.' },
]

const SERVICE = [
  { number: '01', title: 'Primeiro contato', text: 'Conversamos pelo WhatsApp. Antes de mostrar as peças, quero saber da ocasião, do seu estilo e das suas preferências.' },
  { number: '02', title: 'Seleção sob medida', text: 'Separo uma seleção curta e personalizada, por fotos ou vídeo, e sugiro combinações com o que você já usa.' },
  { number: '03', title: 'Hora marcada', text: 'Atendo com hora marcada, sem pressa, e explico com clareza materiais, medidas e cuidados.' },
  { number: '04', title: 'Depois da escolha', text: 'Sigo por perto no pós-venda, com orientação de uso e de cuidado com a peça.' },
]

function Placeholder({ children }: { children: string }) {
  return <mark className="placeholder">[preencher: {children}]</mark>
}

export default function CurationPage() {
  useReveal()
  return (
    <>
      <section className="about-hero">
        <div className="wrap about-split">
          <div data-reveal="hero">
            <div className="label">Curadoria · Isabel Moraes</div>
            <h1 className="serif">Joias que acompanham <em>a sua história.</em></h1>
          </div>
          <div className="about-text" data-reveal="hero">
            <h2 className="sr-only">Quem sou eu</h2>
            <p>Sou Isabel Moraes, fundadora da marca que leva o meu nome, em Socorro, São Paulo. Até o símbolo da marca nasce das minhas iniciais, o “i” de Isabel e o “m” de Moraes.</p>
            <p><Placeholder>apresentação pessoal da Isabel, com trajetória e relação com as joias</Placeholder></p>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="wrap about-split">
          <div data-reveal>
            <div className="label">História e proposta</div>
            <h2 className="serif">Quando a peça deixa de ser adorno <em>e passa a ser assinatura.</em></h2>
          </div>
          <div className="about-text" data-reveal>
            <p><Placeholder>como e quando a marca Isabel Moraes começou</Placeholder></p>
            <p>A Isabel Moraes existe para celebrar a mulher que conquistou o próprio espaço. Ofereço peças que traduzem a sua história com elegância, discrição e brilho verdadeiro.</p>
            <p>Minha proposta é selecionar com rigor joias e semijoias de alto padrão e entregá-las com atendimento pessoal e próximo, do primeiro contato ao pós-venda.</p>
          </div>
        </div>
      </section>

      <section className="pillars">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div className="label">Como escolho</div>
            <h2 className="serif">Uma curadoria com assinatura</h2>
          </div>
          <div className="row">
            {CURATION.map((item) => (
              <div className="pillar" key={item.number} data-reveal>
                <div className="n">{item.number}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-service">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div className="label">Atendimento</div>
            <h2 className="serif">Atendimento é parte da joia</h2>
          </div>
          <ol className="about-steps">
            {SERVICE.map((step) => (
              <li key={step.number} data-reveal>
                <span className="n">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-closing">
        <div className="wrap about-split">
          <figure className="about-photo" data-reveal="hero">
            <img src={portrait} alt="Retrato de Isabel Moraes" width={482} height={640} loading="lazy" />
          </figure>
          <div className="about-text" data-reveal>
            <div className="label">Vamos conversar</div>
            <h2 className="serif">Fico feliz em apresentar <em>as peças a você.</em></h2>
            <p>Se preferir, separo algumas opções no seu estilo. É só me chamar no WhatsApp.</p>
            <div className="ctas">
              <WhatsAppLink message={GENERAL_MESSAGE} className={buttonVariants({ variant: 'dark' })}>Falar no WhatsApp</WhatsAppLink>
              <Link to="/catalogo" className={buttonVariants({ variant: 'line' })}>Ver o catálogo</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
