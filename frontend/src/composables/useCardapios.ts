import { useCallback } from 'react'
import {
  alterarAtivoCardapio,
  atualizarCardapio,
  criarCardapio,
  excluirCardapio,
  listarCardapios,
} from '../api/cardapios'
import type { CardapioInput } from '../types'
import { useAsyncData } from './useAsyncData'

/**
 * Cardápios de um restaurante e as ações sobre eles. Recarrega a lista após cada ação.
 * As regras (ex.: um só cardápio ativo por vez) são da API; os erros dela chegam como ApiError.
 */
export function useCardapios(restauranteId: string) {
  const carregar = useCallback(() => listarCardapios(restauranteId), [restauranteId])
  const { dados, carregando, erro, recarregar } = useAsyncData(carregar)

  const criar = useCallback(
    async (dados: CardapioInput) => {
      const criado = await criarCardapio(restauranteId, dados)
      await recarregar()
      return criado
    },
    [restauranteId, recarregar],
  )

  const atualizar = useCallback(
    async (id: string, dados: CardapioInput) => {
      const atualizado = await atualizarCardapio(restauranteId, id, dados)
      await recarregar()
      return atualizado
    },
    [restauranteId, recarregar],
  )

  const alterarAtivo = useCallback(
    async (id: string, ativo: boolean) => {
      await alterarAtivoCardapio(restauranteId, id, ativo)
      await recarregar()
    },
    [restauranteId, recarregar],
  )

  const excluir = useCallback(
    async (id: string) => {
      await excluirCardapio(restauranteId, id)
      await recarregar()
    },
    [restauranteId, recarregar],
  )

  return { cardapios: dados ?? [], carregando, erro, recarregar, criar, atualizar, alterarAtivo, excluir }
}
