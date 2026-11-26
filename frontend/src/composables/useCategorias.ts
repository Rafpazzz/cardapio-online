import { useCallback } from 'react'
import { atualizarCategoria, criarCategoria, excluirCategoria, listarCategorias } from '../api/categorias'
import type { CategoriaInput } from '../types'
import { useAsyncData } from './useAsyncData'

/** Categorias de um cardápio e as ações sobre elas. Recarrega a lista após cada ação. */
export function useCategorias(restauranteId: string, cardapioId: string) {
  const carregar = useCallback(() => listarCategorias(restauranteId, cardapioId), [restauranteId, cardapioId])
  const { dados, carregando, erro, recarregar } = useAsyncData(carregar)

  const criar = useCallback(
    async (dados: CategoriaInput) => {
      const criada = await criarCategoria(restauranteId, cardapioId, dados)
      await recarregar()
      return criada
    },
    [restauranteId, cardapioId, recarregar],
  )

  const atualizar = useCallback(
    async (id: string, dados: CategoriaInput) => {
      await atualizarCategoria(restauranteId, cardapioId, id, dados)
      await recarregar()
    },
    [restauranteId, cardapioId, recarregar],
  )

  const excluir = useCallback(
    async (id: string) => {
      await excluirCategoria(restauranteId, cardapioId, id)
      await recarregar()
    },
    [restauranteId, cardapioId, recarregar],
  )

  return { categorias: dados ?? [], carregando, erro, recarregar, criar, atualizar, excluir }
}
