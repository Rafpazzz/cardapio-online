import { ROTAS_GESTOR } from '../../routes'
import { IconeInicio, IconeRestaurante } from '../ui/icons'
import PainelLayout from './PainelLayout'
import type { ItemMenu } from './SideMenu'

const ITENS_MENU: ItemMenu[] = [
  { rota: ROTAS_GESTOR.inicio, rotulo: 'Início', icone: <IconeInicio />, exato: true },
  { rota: ROTAS_GESTOR.restaurantes, rotulo: 'Meus restaurantes', icone: <IconeRestaurante /> },
]

/** Painel do gestor. */
export default function GestorLayout() {
  return <PainelLayout itens={ITENS_MENU} rotaInicio={ROTAS_GESTOR.inicio} rotaPerfil={ROTAS_GESTOR.perfil} />
}
