import { ROTAS_ADMIN } from '../../routes'
import { IconeGestores, IconeInicio, IconeRestaurante } from '../ui/icons'
import PainelLayout from './PainelLayout'
import type { ItemMenu } from './SideMenu'

const ITENS_MENU: ItemMenu[] = [
  { rota: ROTAS_ADMIN.inicio, rotulo: 'Início', icone: <IconeInicio />, exato: true },
  { rota: ROTAS_ADMIN.restaurantes, rotulo: 'Restaurantes', icone: <IconeRestaurante /> },
  { rota: ROTAS_ADMIN.gestores, rotulo: 'Gestores', icone: <IconeGestores /> },
]

/** Painel do admin. */
export default function AdminLayout() {
  return <PainelLayout itens={ITENS_MENU} rotaInicio={ROTAS_ADMIN.inicio} rotaPerfil={ROTAS_ADMIN.perfil} />
}
