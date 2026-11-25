import { Outlet } from 'react-router-dom'
import { useDisclosure } from '../../composables/useDisclosure'
import Header from './Header'
import SideMenu, { type ItemMenu } from './SideMenu'

interface PainelLayoutProps {
  itens: ItemMenu[]
  rotaInicio: string
  rotaPerfil: string
}

/** Estrutura de um painel: cabeçalho, menu lateral e a página atual (Outlet). Usada pelo admin e pelo gestor. */
export default function PainelLayout({ itens, rotaInicio, rotaPerfil }: PainelLayoutProps) {
  const menu = useDisclosure()

  return (
    <div className="shell">
      <Header
        rotaInicio={rotaInicio}
        rotaPerfil={rotaPerfil}
        aoAlternarMenu={menu.alternar}
        menuAberto={menu.aberto}
      />
      <div className="shell__corpo">
        <SideMenu itens={itens} aberto={menu.aberto} aoNavegar={menu.fechar} />
        {menu.aberto && <div className="shell__fundo" onClick={menu.fechar} aria-hidden="true" />}
        <main className="shell__conteudo">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
