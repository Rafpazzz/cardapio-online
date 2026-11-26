import type { CardapioPublicoResponse, ProdutoPublico } from '../types'
import { ApiError } from './http'

/**
 * Chamadas do cliente final. NÃO enviam o token da sessão: as rotas públicas são abertas, e um token
 * vencido de quem também usa o painel faria a API responder 401.
 */
async function obter<T>(caminho: string): Promise<T> {
  let resposta: Response
  try {
    resposta = await fetch(caminho, { headers: { Accept: 'application/json' } })
  } catch {
    throw new ApiError(0, 'Não foi possível carregar o cardápio. Verifique sua conexão e tente novamente.')
  }
  if (!resposta.ok) {
    const problema = await resposta.json().catch(() => null)
    throw new ApiError(resposta.status, problema?.detail ?? 'Não foi possível carregar o cardápio.')
  }
  return resposta.json() as Promise<T>
}

/** O cardápio ativo do restaurante (o código é o UUID que está no QR code). */
export const buscarCardapioPublico = (codigo: string) =>
  obter<CardapioPublicoResponse>(`/api/publico/${encodeURIComponent(codigo)}/cardapio`)

export const buscarProdutoPublico = (codigo: string, produtoId: string) =>
  obter<ProdutoPublico>(`/api/publico/${encodeURIComponent(codigo)}/produtos/${encodeURIComponent(produtoId)}`)
