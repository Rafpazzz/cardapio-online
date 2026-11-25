import { useContext } from 'react'
import { AuthContext, type AuthContextValue } from '../context/AuthContext'

export interface UseAuth extends AuthContextValue {
  /** Usuário logado (null se não houver sessão). */
  usuario: NonNullable<AuthContextValue['sessao']>['usuario'] | null
  estaLogado: boolean
}

/** Acesso à sessão: quem está logado, entrar e sair. */
export function useAuth(): UseAuth {
  const contexto = useContext(AuthContext)
  if (!contexto) throw new Error('useAuth precisa estar dentro de <AuthProvider>')
  const usuario = contexto.sessao?.usuario ?? null
  return { ...contexto, usuario, estaLogado: usuario !== null }
}
