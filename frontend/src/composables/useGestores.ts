import { useCallback } from 'react'
import { atualizarGestor, criarGestor, desativarGestor, listarGestores } from '../api/gestores'
import type { Gestor, GestorAtualizarInput, GestorCriarInput } from '../types'
import { useAsyncData } from './useAsyncData'

/** Lista de gestores e as ações do admin sobre eles. Recarrega a lista após cada ação. */
export function useGestores() {
  const { dados, carregando, erro, recarregar } = useAsyncData(listarGestores)

  const criar = useCallback(
    async (dados: GestorCriarInput) => {
      const criado = await criarGestor(dados)
      await recarregar()
      return criado
    },
    [recarregar],
  )

  const atualizar = useCallback(
    async (id: string, dados: GestorAtualizarInput) => {
      const atualizado = await atualizarGestor(id, dados)
      await recarregar()
      return atualizado
    },
    [recarregar],
  )

  const desativar = useCallback(
    async (id: string) => {
      await desativarGestor(id)
      await recarregar()
    },
    [recarregar],
  )

  /** Reativa mantendo nome, e-mail, senha e vínculos atuais (campos omitidos não mudam). */
  const reativar = useCallback(
    async (g: Gestor) => {
      await atualizar(g.id, { nome: g.nome, email: g.email, ativo: true })
    },
    [atualizar],
  )

  return { gestores: dados ?? [], carregando, erro, recarregar, criar, atualizar, desativar, reativar }
}
