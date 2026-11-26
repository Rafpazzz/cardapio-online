/** Rotas do painel do admin. */
export const ROTAS_ADMIN = {
  inicio: '/admin',
  restaurantes: '/admin/restaurantes',
  gestores: '/admin/gestores',
  perfil: '/admin/perfil',
} as const

/** Rotas do painel do gestor. */
export const ROTAS_GESTOR = {
  inicio: '/gestor',
  restaurantes: '/gestor/restaurantes',
  perfil: '/gestor/perfil',
  /** detalhe de um restaurante (com os cardápios dele) */
  restaurante: (id: string) => `/gestor/restaurantes/${id}`,
  /** edição de um cardápio (categorias e produtos) */
  cardapio: (restauranteId: string, cardapioId: string) =>
    `/gestor/restaurantes/${restauranteId}/cardapios/${cardapioId}`,
} as const
