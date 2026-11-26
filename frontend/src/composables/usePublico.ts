import { useCallback } from 'react'
import { buscarCardapioPublico, buscarProdutoPublico } from '../api/publico'
import { useAsyncData } from './useAsyncData'

/** O cardápio ativo de um restaurante (cliente final). */
export function useCardapioPublico(codigo: string) {
  const carregar = useCallback(() => buscarCardapioPublico(codigo), [codigo])
  return useAsyncData(carregar)
}

/** Um produto do cardápio ativo, com suas mídias 2D e 3D. */
export function useProdutoPublico(codigo: string, produtoId: string) {
  const carregar = useCallback(() => buscarProdutoPublico(codigo, produtoId), [codigo, produtoId])
  return useAsyncData(carregar)
}
