import { useCallback, useEffect, useState } from 'react'
import { ApiError } from '../api/http'

/**
 * Carrega dados de uma função assíncrona e controla carregando/erro.
 * {@code carregando} só é true na primeira carga; ao recarregar, os dados atuais continuam na tela.
 */
export function useAsyncData<T>(carregar: () => Promise<T>) {
  const [dados, setDados] = useState<T | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const recarregar = useCallback(async () => {
    try {
      setDados(await carregar())
      setErro('')
    } catch (e) {
      setErro(e instanceof ApiError ? e.message : 'Não foi possível carregar os dados.')
    } finally {
      setCarregando(false)
    }
  }, [carregar])

  useEffect(() => {
    // carga inicial: a atualização de estado acontece de forma assíncrona, dentro de recarregar
    void recarregar()
  }, [recarregar])

  return { dados, carregando, erro, recarregar }
}
