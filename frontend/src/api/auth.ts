import type { LoginResponse } from '../types'
import { http } from './http'

export function login(email: string, senha: string) {
  return http.post<LoginResponse>('/api/auth/login', { email, senha })
}

/** Cadastro público: cria sempre um GESTOR (o perfil não é enviado nem aceito pela API). */
export function cadastrar(nome: string, email: string, senha: string) {
  return http.post<LoginResponse>('/api/auth/cadastro', { nome, email, senha })
}
