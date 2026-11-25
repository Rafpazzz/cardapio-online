import { ApiError } from '../api/http'

export interface ErroFormulario {
  /** mensagem geral (não ligada a um campo) */
  geral: string
  /** mensagens por campo, exatamente como a API devolveu */
  campos: Record<string, string>
}

/**
 * Converte um erro de chamada à API em mensagens para o formulário.
 * O front não cria mensagens nem regras: mostra o que a API disse, no campo que a API apontou.
 */
export function traduzirErro(erro: unknown): ErroFormulario {
  if (!(erro instanceof ApiError)) return { geral: 'Ocorreu um erro inesperado.', campos: {} }
  if (Object.keys(erro.fieldErrors).length > 0) return { geral: '', campos: erro.fieldErrors }
  return { geral: erro.message, campos: {} }
}
