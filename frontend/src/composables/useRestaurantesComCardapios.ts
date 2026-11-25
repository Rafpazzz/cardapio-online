import { useCallback } from 'react'
import { listarCardapios } from '../api/cardapios'
import { listarMeusRestaurantes } from '../api/meusRestaurantes'
import type { Cardapio, Restaurante } from '../types'
import { useAsyncData } from './useAsyncData'

export interface RestauranteComCardapios {
  restaurante: Restaurante
  cardapios: Cardapio[]
}

/** Os restaurantes do gestor, cada um com a lista dos seus cardápios (para a tela inicial). */
export function useRestaurantesComCardapios() {
  const carregar = useCallback(async (): Promise<RestauranteComCardapios[]> => {
    const restaurantes = await listarMeusRestaurantes()
    return Promise.all(
      restaurantes.map(async (restaurante) => ({ restaurante, cardapios: await listarCardapios(restaurante.id) })),
    )
  }, [])
  const { dados, carregando, erro } = useAsyncData(carregar)
  return { itens: dados ?? [], carregando, erro }
}
