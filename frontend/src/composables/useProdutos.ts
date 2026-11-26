import { useCallback } from 'react'
import {
  adicionarMidia,
  enviarMidia,
  alterarDisponibilidade,
  atualizarProduto,
  criarProduto,
  excluirProduto,
  listarProdutosDoCardapio,
  removerMidia,
} from '../api/produtos'
import type { MidiaArquivoInput, MidiaInput, ProdutoInput } from '../types'
import { useAsyncData } from './useAsyncData'

/** Produtos de um cardápio e as ações sobre eles (inclui as mídias 2D/3D). Recarrega a lista após cada ação. */
export function useProdutos(restauranteId: string, cardapioId: string) {
  const carregar = useCallback(
    () => listarProdutosDoCardapio(restauranteId, cardapioId),
    [restauranteId, cardapioId],
  )
  const { dados, carregando, erro, recarregar } = useAsyncData(carregar)

  const criar = useCallback(
    async (dados: ProdutoInput) => {
      const criado = await criarProduto(restauranteId, dados)
      await recarregar()
      return criado
    },
    [restauranteId, recarregar],
  )

  const atualizar = useCallback(
    async (id: string, dados: ProdutoInput) => {
      const atualizado = await atualizarProduto(restauranteId, id, dados)
      await recarregar()
      return atualizado
    },
    [restauranteId, recarregar],
  )

  const alterarEmFalta = useCallback(
    async (id: string, disponivel: boolean) => {
      await alterarDisponibilidade(restauranteId, id, disponivel)
      await recarregar()
    },
    [restauranteId, recarregar],
  )

  const excluir = useCallback(
    async (id: string) => {
      await excluirProduto(restauranteId, id)
      await recarregar()
    },
    [restauranteId, recarregar],
  )

  const incluirMidia = useCallback(
    async (produtoId: string, dados: MidiaInput) => {
      const atualizado = await adicionarMidia(restauranteId, produtoId, dados)
      await recarregar()
      return atualizado
    },
    [restauranteId, recarregar],
  )

  const incluirMidiaArquivo = useCallback(
    async (produtoId: string, dados: MidiaArquivoInput) => {
      const atualizado = await enviarMidia(restauranteId, produtoId, dados)
      await recarregar()
      return atualizado
    },
    [restauranteId, recarregar],
  )

  const excluirMidia = useCallback(
    async (produtoId: string, midiaId: string) => {
      const atualizado = await removerMidia(restauranteId, produtoId, midiaId)
      await recarregar()
      return atualizado
    },
    [restauranteId, recarregar],
  )

  return {
    produtos: dados ?? [],
    carregando,
    erro,
    recarregar,
    criar,
    atualizar,
    alterarEmFalta,
    excluir,
    incluirMidia,
    incluirMidiaArquivo,
    excluirMidia,
  }
}
