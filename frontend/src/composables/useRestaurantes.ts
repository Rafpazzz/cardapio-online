import { useCallback } from 'react'
import {
  atualizarRestaurante,
  criarRestaurante,
  desativarRestaurante,
  listarRestaurantes,
} from '../api/restaurantes'
import type { Restaurante, RestauranteInput } from '../types'
import { useAsyncData } from './useAsyncData'

/** Lista de restaurantes e as ações do admin sobre eles. Recarrega a lista após cada ação. */
export function useRestaurantes() {
  const { dados, carregando, erro, recarregar } = useAsyncData(listarRestaurantes)

  const criar = useCallback(
    async (dados: RestauranteInput) => {
      const criado = await criarRestaurante(dados)
      await recarregar()
      return criado
    },
    [recarregar],
  )

  const atualizar = useCallback(
    async (id: string, dados: RestauranteInput) => {
      const atualizado = await atualizarRestaurante(id, dados)
      await recarregar()
      return atualizado
    },
    [recarregar],
  )

  const desativar = useCallback(
    async (id: string) => {
      await desativarRestaurante(id)
      await recarregar()
    },
    [recarregar],
  )

  /** A API só reativa via PUT completo, então reenviamos os dados atuais com ativo = true. */
  const reativar = useCallback(
    async (r: Restaurante) => {
      await atualizar(r.id, {
        nome: r.nome,
        slug: r.slug,
        descricao: r.descricao,
        telefone: r.telefone,
        logoUrl: r.logoUrl,
        corPrimaria: r.corPrimaria,
        ativo: true,
      })
    },
    [atualizar],
  )

  return { restaurantes: dados ?? [], carregando, erro, recarregar, criar, atualizar, desativar, reativar }
}
