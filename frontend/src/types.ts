export type Perfil = 'ADMIN' | 'GESTOR'

export interface Usuario {
  id: string
  nome: string
  email: string
  perfil: Perfil
  /** ids (UUID) dos restaurantes vinculados */
  restaurantes: string[]
}

/** Resposta de /api/auth/login e /api/auth/cadastro */
export interface LoginResponse {
  token: string
  tipo: string
  expiraEmSegundos: number
  usuario: Usuario
}
