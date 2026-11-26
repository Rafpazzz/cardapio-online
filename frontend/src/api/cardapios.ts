import type { Cardapio, CardapioInput } from '../types'
import { http } from './http'

const base = (restauranteId: string) => `/api/gestor/restaurantes/${restauranteId}/cardapios`

export const listarCardapios = (restauranteId: string) => http.get<Cardapio[]>(base(restauranteId))

export const buscarCardapio = (restauranteId: string, id: string) =>
  http.get<Cardapio>(`${base(restauranteId)}/${id}`)

export const criarCardapio = (restauranteId: string, dados: CardapioInput) =>
  http.post<Cardapio>(base(restauranteId), dados)

export const atualizarCardapio = (restauranteId: string, id: string, dados: CardapioInput) =>
  http.put<Cardapio>(`${base(restauranteId)}/${id}`, dados)

/** Ativa/desativa. A API recusa (409) ativar enquanto outro cardápio do restaurante estiver ativo. */
export const alterarAtivoCardapio = (restauranteId: string, id: string, ativo: boolean) =>
  http.patch<Cardapio>(`${base(restauranteId)}/${id}/ativo`, { ativo })

export const excluirCardapio = (restauranteId: string, id: string) => http.delete(`${base(restauranteId)}/${id}`)
