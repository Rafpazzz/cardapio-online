import { ApiError } from '../api/http'

export interface ErroFormulario {
  /** mensagem geral (não ligada a um campo) */
  geral: string
  /** mensagens por campo, no formato devolvido pela API */
  campos: Record<string, string>
}

/**
 * Converte um erro de chamada à API em mensagens para o formulário.
 * {@code mapaConflito} diz em qual campo mostrar um 409 (ex.: { slug: 'Este slug já está em uso.' }).
 */
export function traduzirErro(erro: unknown, mapaConflito: Record<string, string> = {}): ErroFormulario {
  if (!(erro instanceof ApiError)) return { geral: 'Ocorreu um erro inesperado.', campos: {} }

  if (erro.status === 409) {
    const campo = Object.keys(mapaConflito)[0]
    if (campo) return { geral: '', campos: { [campo]: mapaConflito[campo] } }
  }
  if (erro.status === 400 && Object.keys(erro.fieldErrors).length > 0) {
    return { geral: '', campos: erro.fieldErrors }
  }
  return { geral: erro.message, campos: {} }
}
