import type { Gestor, GestorAtualizarInput, GestorCriarInput } from '../types'
import { http } from './http'

const BASE = '/api/admin/gestores'

export const listarGestores = () => http.get<Gestor[]>(BASE)

export const criarGestor = (dados: GestorCriarInput) => http.post<Gestor>(BASE, dados)

export const atualizarGestor = (id: string, dados: GestorAtualizarInput) =>
  http.put<Gestor>(`${BASE}/${id}`, dados)

/** Não apaga: apenas desativa o gestor (o login dele passa a ser recusado). */
export const desativarGestor = (id: string) => http.delete(`${BASE}/${id}`)
