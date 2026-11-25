import { Outlet } from 'react-router-dom'
import { useDisclosure } from '../../composables/useDisclosure'
import { ROTAS_ADMIN } from '../../routes'
import { IconeGestores, IconeInicio, IconeRestaurante } from '../ui/icons'
import Header from './Header'
import SideMenu, { type ItemMenu } from './SideMenu'

const ITENS_MENU: ItemMenu[] = [
  { rota: ROTAS_ADMIN.inicio, rotulo: 'Início', icone: <IconeInicio />, exato: true },
  { rota: ROTAS_ADMIN.restaurantes, rotulo: 'Restaurantes', icone: <IconeRestaurante /> },
  { rota: ROTAS_ADMIN.gestores, rotulo: 'Gestores', icone: <IconeGestores /> },
]

/** Estrutura do painel do admin: cabeçalho, menu lateral e a página atual (Outlet). */
export default function AdminLayout() {
  const menu = useDisclosure()

  return (
    <div className="shell">
      <Header
        rotaInicio={ROTAS_ADMIN.inicio}
        rotaPerfil={ROTAS_ADMIN.perfil}
        aoAlternarMenu={menu.alternar}
        menuAberto={menu.aberto}
      />
      <div className="shell__corpo">
        <SideMenu itens={ITENS_MENU} aberto={menu.aberto} aoNavegar={menu.fechar} />
        {menu.aberto && <div className="shell__fundo" onClick={menu.fechar} aria-hidden="true" />}
        <main className="shell__conteudo">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
