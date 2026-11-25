import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import RequireAdmin from './components/auth/RequireAdmin'
import AdminLayout from './components/layout/AdminLayout'
import { AuthProvider } from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import AuthPage from './pages/auth/AuthPage'
import GestoresPage from './pages/admin/GestoresPage'
import HomePage from './pages/admin/HomePage'
import PerfilPage from './pages/admin/PerfilPage'
import RestaurantesPage from './pages/admin/RestaurantesPage'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route path="/" element={<AuthPage />} />

            {/* painel do admin: só entra com sessão de perfil ADMIN */}
            <Route element={<RequireAdmin />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<HomePage />} />
                <Route path="restaurantes" element={<RestaurantesPage />} />
                <Route path="gestores" element={<GestoresPage />} />
                <Route path="perfil" element={<PerfilPage />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
