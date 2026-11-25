import { Link } from 'react-router-dom'
import { IconeMenu } from '../ui/icons'
import Logo from '../ui/Logo'
import UserMenu from './UserMenu'

interface HeaderProps {
  /** para onde a logo leva */
  rotaInicio: string
  rotaPerfil: string
  /** abre/fecha o menu lateral em telas pequenas */
  aoAlternarMenu: () => void
  menuAberto: boolean
}

/** Cabeçalho: logo e nome da plataforma à esquerda; menu do usuário à direita. */
export default function Header({ rotaInicio, rotaPerfil, aoAlternarMenu, menuAberto }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__esquerda">
        <button
          type="button"
          className="header__hamburguer"
          onClick={aoAlternarMenu}
          aria-label="Abrir menu de navegação"
          aria-expanded={menuAberto}
          aria-controls="menu-lateral"
        >
          <IconeMenu />
        </button>
        <Link to={rotaInicio} className="header__marca" aria-label="Ir para o início">
          <Logo />
        </Link>
      </div>
      <UserMenu rotaPerfil={rotaPerfil} />
    </header>
  )
}
