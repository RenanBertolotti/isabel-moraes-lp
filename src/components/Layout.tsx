import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import logoBlack from '@/assets/logo-black.webp'
import logoGold from '@/assets/logo-gold.webp'
import { buttonVariants } from '@/components/ui/variants'
import { GENERAL_MESSAGE } from '@/lib/whatsapp'
import { WhatsAppLink } from './WhatsAppLink'

const navClass = ({ isActive }: { isActive: boolean }) => (isActive ? 'on' : undefined)

export function Layout() {
  const { pathname, key, state } = useLocation()
  const navigation = state as { section?: string; keepScroll?: boolean } | null
  const section = navigation?.section
  const keepScroll = navigation?.keepScroll

  useEffect(() => {
    if (keepScroll) return
    const target = section ? document.getElementById(section) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, key, section, keepScroll])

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
            <Link to="/" state={{ section: 'curation' }}>Curadoria</Link>
            <WhatsAppLink message={GENERAL_MESSAGE} className={buttonVariants({ variant: 'dark' })}>WhatsApp</WhatsAppLink>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <div className="wrap">
          <div className="f" data-reveal>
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
