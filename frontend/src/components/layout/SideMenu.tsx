import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'

export interface ItemMenu {
  rota: string
  rotulo: string
  icone: ReactNode
  /** só marca como ativo na rota exata (usado no "Início") */
  exato?: boolean
}

interface SideMenuProps {
  itens: ItemMenu[]
  aberto: boolean
  aoNavegar: () => void
}

/** Menu lateral de navegação. Em telas pequenas vira uma gaveta controlada pelo cabeçalho. */
export default function SideMenu({ itens, aberto, aoNavegar }: SideMenuProps) {
  return (
    <nav id="menu-lateral" className={`sidemenu ${aberto ? 'sidemenu--aberto' : ''}`} aria-label="Navegação principal">
      <ul className="sidemenu__lista">
        {itens.map((item) => (
          <li key={item.rota}>
            <NavLink
              to={item.rota}
              end={item.exato}
              className={({ isActive }) => `sidemenu__item ${isActive ? 'sidemenu__item--ativo' : ''}`}
              onClick={aoNavegar}
            >
              {item.icone}
              <span>{item.rotulo}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
