import { useCallback } from 'react'
import { useToast } from './useToast'

/** Copia um texto para a área de transferência e avisa com um toast. */
export function useCopiar() {
  const toast = useToast()
  return useCallback(
    async (texto: string, mensagemSucesso: string) => {
      try {
        await navigator.clipboard.writeText(texto)
        toast.sucesso(mensagemSucesso)
      } catch {
        toast.erro(`Não foi possível copiar. Valor: ${texto}`)
      }
    },
    [toast],
  )
}
