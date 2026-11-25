import { useCallback, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../composables/useAuth'
import { useClickOutside } from '../../composables/useClickOutside'
import { useDisclosure } from '../../composables/useDisclosure'
import Avatar from '../ui/Avatar'
import { IconePerfil, IconeSair } from '../ui/icons'

interface UserMenuProps {
  /** rota da página de perfil */
  rotaPerfil: string
}

/** Bolinha com as iniciais do usuário; ao clicar abre o menu com "Meu perfil" e "Sair". */
export default function UserMenu({ rotaPerfil }: UserMenuProps) {
  const { usuario, sair } = useAuth()
  const navegar = useNavigate()
  const { aberto, fechar, alternar } = useDisclosure()
  const raiz = useRef<HTMLDivElement>(null)

  useClickOutside(raiz, aberto, fechar)

  const aoSair = useCallback(() => {
    fechar()
    sair()
    navegar('/', { replace: true })
  }, [fechar, sair, navegar])

  if (!usuario) return null

  return (
    <div className="usermenu" ref={raiz}>
      <button
        type="button"
        className="usermenu__botao"
        onClick={alternar}
        aria-haspopup="menu"
        aria-expanded={aberto}
        aria-label={`Menu do usuário ${usuario.nome}`}
      >
        <Avatar nome={usuario.nome} />
      </button>

      {aberto && (
        <div className="usermenu__painel" role="menu">
          <div className="usermenu__identificacao">
            <strong>{usuario.nome}</strong>
            <span>{usuario.email}</span>
          </div>
          <Link to={rotaPerfil} className="usermenu__item" role="menuitem" onClick={fechar}>
            <IconePerfil /> Meu perfil
          </Link>
          <button type="button" className="usermenu__item" role="menuitem" onClick={aoSair}>
            <IconeSair /> Sair
          </button>
        </div>
      )}
    </div>
  )
}
