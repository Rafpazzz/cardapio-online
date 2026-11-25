import { useCallback } from 'react'
import { atualizarMeuRestaurante, criarMeuRestaurante, listarMeusRestaurantes } from '../api/meusRestaurantes'
import type { RestauranteGestorInput } from '../types'
import { useAsyncData } from './useAsyncData'

/** Restaurantes do gestor logado e as ações de criar/editar. Recarrega a lista após cada ação. */
export function useMeusRestaurantes() {
  const { dados, carregando, erro, recarregar } = useAsyncData(listarMeusRestaurantes)

  const criar = useCallback(
    async (dados: RestauranteGestorInput) => {
      const criado = await criarMeuRestaurante(dados)
      await recarregar()
      return criado
    },
    [recarregar],
  )

  const atualizar = useCallback(
    async (id: string, dados: RestauranteGestorInput) => {
      const atualizado = await atualizarMeuRestaurante(id, dados)
      await recarregar()
      return atualizado
    },
    [recarregar],
  )

  return { restaurantes: dados ?? [], carregando, erro, recarregar, criar, atualizar }
}
