import type { MidiaArquivoInput, MidiaInput, Produto, ProdutoInput } from '../types'
import { http } from './http'

const raiz = (restauranteId: string) => `/api/gestor/restaurantes/${restauranteId}`

/** Produtos de todas as categorias de um cardápio. */
export const listarProdutosDoCardapio = (restauranteId: string, cardapioId: string) =>
  http.get<Produto[]>(`${raiz(restauranteId)}/cardapios/${cardapioId}/produtos`)

export const criarProduto = (restauranteId: string, dados: ProdutoInput) =>
  http.post<Produto>(`${raiz(restauranteId)}/produtos`, dados)

export const atualizarProduto = (restauranteId: string, id: string, dados: ProdutoInput) =>
  http.put<Produto>(`${raiz(restauranteId)}/produtos/${id}`, dados)

export const alterarDisponibilidade = (restauranteId: string, id: string, disponivel: boolean) =>
  http.patch<Produto>(`${raiz(restauranteId)}/produtos/${id}/disponibilidade`, { disponivel })

export const excluirProduto = (restauranteId: string, id: string) =>
  http.delete(`${raiz(restauranteId)}/produtos/${id}`)

/** Mídias do produto (foto 2D e modelos 3D), registradas por URL. Devolvem o produto atualizado. */
export const adicionarMidia = (restauranteId: string, produtoId: string, dados: MidiaInput) =>
  http.post<Produto>(`${raiz(restauranteId)}/produtos/${produtoId}/midias`, dados)

/** Envia um arquivo do dispositivo (foto ou modelo 3D); a API guarda o arquivo e cria a mídia. */
export const enviarMidia = (restauranteId: string, produtoId: string, { tipo, arquivo, principal }: MidiaArquivoInput) => {
  const corpo = new FormData()
  corpo.append('tipo', tipo)
  corpo.append('principal', String(!!principal))
  corpo.append('arquivo', arquivo)
  return http.post<Produto>(`${raiz(restauranteId)}/produtos/${produtoId}/midias/arquivo`, corpo)
}

export const removerMidia = (restauranteId: string, produtoId: string, midiaId: string) =>
  http.delete<Produto>(`${raiz(restauranteId)}/produtos/${produtoId}/midias/${midiaId}`)
