import type { Restaurante, RestauranteGestorInput } from '../types'
import { http } from './http'

const BASE = '/api/gestor/restaurantes'

/** Restaurantes do gestor logado. */
export const listarMeusRestaurantes = () => http.get<Restaurante[]>(BASE)

export const buscarMeuRestaurante = (id: string) => http.get<Restaurante>(`${BASE}/${id}`)

/** O gestor cria o próprio restaurante (já fica vinculado a ele; o slug é gerado pela API). */
export const criarMeuRestaurante = (dados: RestauranteGestorInput) => http.post<Restaurante>(BASE, dados)

export const atualizarMeuRestaurante = (id: string, dados: RestauranteGestorInput) =>
  http.put<Restaurante>(`${BASE}/${id}`, dados)
