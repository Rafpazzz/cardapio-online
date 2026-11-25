import { createContext, useCallback, useMemo, useState, type ReactNode } from 'react'
import { limparSessao, lerSessao, salvarSessao } from '../session'
import type { LoginResponse, Sessao } from '../types'

export interface AuthContextValue {
  sessao: Sessao | null
  /** Guarda a sessão recebida do login/cadastro. */
  entrar: (resposta: LoginResponse) => void
  /** Encerra a sessão neste navegador. */
  sair: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

/** Mantém a sessão do usuário em memória (e no localStorage) para toda a aplicação. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [sessao, setSessao] = useState<Sessao | null>(() => lerSessao())

  const entrar = useCallback((resposta: LoginResponse) => {
    salvarSessao(resposta)
    setSessao(lerSessao())
  }, [])

  const sair = useCallback(() => {
    limparSessao()
    setSessao(null)
  }, [])

  const valor = useMemo(() => ({ sessao, entrar, sair }), [sessao, entrar, sair])
  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}
