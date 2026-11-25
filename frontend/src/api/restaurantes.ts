import type { Restaurante, RestauranteInput } from '../types'
import { http } from './http'

const BASE = '/api/admin/restaurantes'

export const listarRestaurantes = () => http.get<Restaurante[]>(BASE)

export const criarRestaurante = (dados: RestauranteInput) => http.post<Restaurante>(BASE, dados)

export const atualizarRestaurante = (id: string, dados: RestauranteInput) =>
  http.put<Restaurante>(`${BASE}/${id}`, dados)

/** Não apaga: apenas desativa o restaurante. */
export const desativarRestaurante = (id: string) => http.delete(`${BASE}/${id}`)
