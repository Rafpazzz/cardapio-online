import type { LoginResponse } from '../types'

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

async function post<T>(path: string, body: unknown): Promise<T> {
  let resposta: Response
  try {
    resposta = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, 'Não foi possível conectar ao servidor. Tente novamente em instantes.')
  }

  if (!resposta.ok) {
    const problema = await resposta.json().catch(() => null)
    throw new ApiError(
      resposta.status,
      problema?.detail ?? 'Ocorreu um erro inesperado.',
      problema?.erros ?? {},
    )
  }
  return resposta.json() as Promise<T>
}

export function login(email: string, senha: string) {
  return post<LoginResponse>('/api/auth/login', { email, senha })
}

/** Cadastro público: cria sempre um GESTOR (o perfil não é enviado nem aceito pela API). */
export function cadastrar(nome: string, email: string, senha: string) {
  return post<LoginResponse>('/api/auth/cadastro', { nome, email, senha })
}
