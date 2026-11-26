import type { Categoria, CategoriaInput } from '../types'
import { http } from './http'

const base = (restauranteId: string, cardapioId: string) =>
  `/api/gestor/restaurantes/${restauranteId}/cardapios/${cardapioId}/categorias`

export const listarCategorias = (restauranteId: string, cardapioId: string) =>
  http.get<Categoria[]>(base(restauranteId, cardapioId))

export const criarCategoria = (restauranteId: string, cardapioId: string, dados: CategoriaInput) =>
  http.post<Categoria>(base(restauranteId, cardapioId), dados)

export const atualizarCategoria = (restauranteId: string, cardapioId: string, id: string, dados: CategoriaInput) =>
  http.put<Categoria>(`${base(restauranteId, cardapioId)}/${id}`, dados)

/** A API recusa (409) remover uma categoria que ainda tem produtos. */
export const excluirCategoria = (restauranteId: string, cardapioId: string, id: string) =>
  http.delete(`${base(restauranteId, cardapioId)}/${id}`)
