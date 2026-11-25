import { useCallback } from 'react'
import { buscarMeuRestaurante } from '../api/meusRestaurantes'
import { useAsyncData } from './useAsyncData'

/** Dados de um restaurante do gestor (a API responde 403/404 se não for dele ou não existir). */
export function useRestauranteDetalhe(restauranteId: string) {
  const carregar = useCallback(() => buscarMeuRestaurante(restauranteId), [restauranteId])
  const { dados, carregando, erro, recarregar } = useAsyncData(carregar)
  return { restaurante: dados, carregando, erro, recarregar }
}
