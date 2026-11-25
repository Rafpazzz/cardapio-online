import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../composables/useAuth'

/** Protege as rotas do painel do admin: sem sessão ou sem perfil ADMIN, volta para o login. */
export default function RequireAdmin() {
  const { usuario } = useAuth()
  if (!usuario || usuario.perfil !== 'ADMIN') return <Navigate to="/" replace />
  return <Outlet />
}
