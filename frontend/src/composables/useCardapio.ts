import { useCallback } from 'react'
import { alterarAtivoCardapio, atualizarCardapio, buscarCardapio } from '../api/cardapios'
import type { CardapioInput } from '../types'
import { useAsyncData } from './useAsyncData'

/** Um cardápio de um restaurante (dados, editar e ativar/desativar). As regras são da API. */
export function useCardapio(restauranteId: string, cardapioId: string) {
  const carregar = useCallback(() => buscarCardapio(restauranteId, cardapioId), [restauranteId, cardapioId])
  const { dados, carregando, erro, recarregar } = useAsyncData(carregar)

  const atualizar = useCallback(
    async (dados: CardapioInput) => {
      await atualizarCardapio(restauranteId, cardapioId, dados)
      await recarregar()
    },
    [restauranteId, cardapioId, recarregar],
  )

  const alterarAtivo = useCallback(
    async (ativo: boolean) => {
      await alterarAtivoCardapio(restauranteId, cardapioId, ativo)
      await recarregar()
    },
    [restauranteId, cardapioId, recarregar],
  )

  return { cardapio: dados, carregando, erro, recarregar, atualizar, alterarAtivo }
}
