import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../composables/useAuth'
import type { Perfil } from '../../types'

/**
 * Protege as rotas de um painel: sem sessão ou com outro perfil, volta para o login
 * (de onde quem já está logado é levado ao painel do próprio perfil).
 */
export default function RequirePerfil({ perfil }: { perfil: Perfil }) {
  const { usuario } = useAuth()
  if (!usuario || usuario.perfil !== perfil) return <Navigate to="/" replace />
  return <Outlet />
}
