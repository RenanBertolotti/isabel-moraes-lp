import Lenis from 'lenis'
import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import logoBlack from '@/assets/logo-black.webp'
import logoGold from '@/assets/logo-gold.webp'
import { buttonVariants } from '@/components/ui/variants'
import { GENERAL_MESSAGE } from '@/lib/whatsapp'
import { WhatsAppLink } from './WhatsAppLink'

const navClass = ({ isActive }: { isActive: boolean }) => (isActive ? 'on' : undefined)

export function Layout() {
  const { pathname, key, state } = useLocation()
  const keepScroll = (state as { keepScroll?: boolean } | null)?.keepScroll

  const lenis = useRef<Lenis>(null)

  // Suaviza os degraus da roda do mouse; no toque a rolagem continua a do aparelho.
  useEffect(() => {
    if (!window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches) return
    const instance = new Lenis({ autoRaf: true, lerp: 0.09 })
    lenis.current = instance
    return () => {
      instance.destroy()
      lenis.current = null
    }
  }, [])

  useEffect(() => {
    if (keepScroll) return
    lenis.current?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
  }, [pathname, key, keepScroll])

  return (
    <>
      <aside className="announce" aria-label="Condição da seleção">
        <span>Seleção limitada</span>
        <i />
        <span><b>20% off no Pix</b></span>
        <i />
        <span>Condição válida enquanto durarem as peças desta seleção</span>
      </aside>
      <header className="top">
        <div className="wrap nav">
          <Link to="/" aria-label="Isabel Moraes, página inicial">
            <img className="logo" src={logoBlack} alt="Isabel Moraes" width={630} height={113} />
          </Link>
          <nav className="menu" aria-label="Principal">
            <NavLink to="/" end className={navClass}>Início</NavLink>
            <NavLink to="/catalogo" className={navClass}>Catálogo</NavLink>
            <NavLink to="/curadoria" className={navClass}>Curadoria</NavLink>
            <WhatsAppLink message={GENERAL_MESSAGE} className={buttonVariants({ variant: 'dark' })}>WhatsApp</WhatsAppLink>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <div className="wrap">
          <div className="f">
            <img src={logoGold} alt="Isabel Moraes" width={600} height={108} loading="lazy" />
            <nav className="cols" aria-label="Rodapé">
              <Link to="/">Início</Link>
              <Link to="/catalogo">Catálogo</Link>
              <WhatsAppLink message={GENERAL_MESSAGE}>WhatsApp</WhatsAppLink>
            </nav>
          </div>
          <div className="fine">
            <span>Isabel Moraes · Joias e Acessórios</span>
            <span>Joias exclusivas · Atendimento pessoal</span>
          </div>
        </div>
      </footer>
    </>
  )
}
