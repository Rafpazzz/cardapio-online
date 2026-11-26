import { limparSessao, lerSessao } from '../session'

/** Erro devolvido pela API (formato ProblemDetail, com "erros" por campo na validação). */
export class ApiError extends Error {
  status: number
  fieldErrors: Record<string, string>

  constructor(status: number, message: string, fieldErrors: Record<string, string> = {}) {
    super(message)
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

type Metodo = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

/**
 * Cliente HTTP único da aplicação: envia o token da sessão (se houver), converte erros em ApiError
 * e, se o token for recusado (401), encerra a sessão e volta para o login.
 */
async function requisitar<T>(metodo: Metodo, caminho: string, corpo?: unknown): Promise<T> {
  const sessao = lerSessao()
  const headers: Record<string, string> = {}
  const envioDeArquivo = corpo instanceof FormData
  // com FormData o navegador define o Content-Type (multipart) sozinho, com o separador correto
  if (corpo !== undefined && !envioDeArquivo) headers['Content-Type'] = 'application/json'
  if (sessao) headers.Authorization = `Bearer ${sessao.token}`

  let resposta: Response
  try {
    resposta = await fetch(caminho, {
      method: metodo,
      headers,
      body: corpo === undefined ? undefined : envioDeArquivo ? corpo : JSON.stringify(corpo),
    })
  } catch {
    throw new ApiError(0, 'Não foi possível conectar ao servidor. Tente novamente em instantes.')
  }

  if (resposta.status === 401 && sessao) {
    limparSessao()
    window.location.assign('/')
    throw new ApiError(401, 'Sua sessão expirou. Faça login novamente.')
  }

  if (!resposta.ok) {
    const problema = await resposta.json().catch(() => null)
    throw new ApiError(
      resposta.status,
      problema?.detail ?? 'Ocorreu um erro inesperado.',
      problema?.erros ?? {},
    )
  }

  if (resposta.status === 204) return undefined as T
  return resposta.json() as Promise<T>
}

export const http = {
  get: <T>(caminho: string) => requisitar<T>('GET', caminho),
  post: <T>(caminho: string, corpo: unknown) => requisitar<T>('POST', caminho, corpo),
  put: <T>(caminho: string, corpo: unknown) => requisitar<T>('PUT', caminho, corpo),
  patch: <T>(caminho: string, corpo: unknown) => requisitar<T>('PATCH', caminho, corpo),
  delete: <T = void>(caminho: string) => requisitar<T>('DELETE', caminho),
}
